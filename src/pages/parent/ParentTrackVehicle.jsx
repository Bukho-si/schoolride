import { useState, useEffect, useRef } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { parents, drivers, vehicles, routes, students, schools, simulatedRoute } from '../../data/mockData';
import { Navigation, MapPin, Clock, Gauge, Play, Pause, RotateCcw, Bus, AlertTriangle, Bell } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const currentParent = parents[0];
const myDriver = drivers.find(d => d.id === currentParent.assignedDriver);
const myVehicle = myDriver ? vehicles.find(v => v.id === myDriver.vehicleId) : null;
const myRoute = routes.find(r => r.driver === myDriver?.id);
const myChildren = students.filter(s => s.parentId === currentParent.id);
const pickupSchool = schools.find(s => s.name === myChildren[0]?.school);

const pickupCoords = simulatedRoute[0];
const schoolCoords = simulatedRoute[simulatedRoute.length - 1];

function haversineDistance(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function ParentTrackVehicle() {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const vehicleMarker = useRef(null);
  const [posIndex, setPosIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentPos, setCurrentPos] = useState(simulatedRoute[0]);
  const [showApproachingAlert, setShowApproachingAlert] = useState(false);
  const [alertDismissed, setAlertDismissed] = useState(false);
  const [timeline, setTimeline] = useState([
    { id: 1, event: 'Route assigned', time: '06:15', icon: '📋', type: 'info' },
  ]);
  const intervalRef = useRef(null);

  const distToPickup = haversineDistance(currentPos.lat, currentPos.lng, pickupCoords.lat, pickupCoords.lng);
  const distToSchool = haversineDistance(currentPos.lat, currentPos.lng, schoolCoords.lat, schoolCoords.lng);
  const speed = isPlaying ? 40 : 0;
  const etaMinutes = speed > 0 ? Math.round((distToSchool / speed) * 60) : '—';
  const progressPercent = Math.round((posIndex / (simulatedRoute.length - 1)) * 100);

  // Vehicle approaching alert (within 2km of pickup)
  useEffect(() => {
    if (distToPickup <= 2 && distToPickup > 0 && !alertDismissed && posIndex > 0) {
      setShowApproachingAlert(true);
    }
    // Add timeline events based on progress
    if (posIndex === 1 && timeline.length === 1) {
      setTimeline(prev => [...prev, { id: 2, event: 'Driver started route', time: new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' }), icon: '🚌', type: 'start' }]);
    }
    if (posIndex >= 3 && posIndex < 5 && timeline.length === 2) {
      setTimeline(prev => [...prev, { id: 3, event: 'Vehicle approaching pickup', time: new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' }), icon: '📍', type: 'approaching' }]);
    }
    if (posIndex >= 7 && posIndex < 9 && timeline.length === 3) {
      setTimeline(prev => [...prev, { id: 4, event: 'Child picked up', time: new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' }), icon: '✅', type: 'pickup' }]);
    }
    if (posIndex >= simulatedRoute.length - 1 && timeline.length === 4) {
      setTimeline(prev => [...prev, { id: 5, event: 'Child dropped off at school', time: new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' }), icon: '🏫', type: 'dropoff' }]);
    }
  }, [posIndex, distToPickup]);

  // Leaflet init
  useEffect(() => {
    if (mapInstance.current) return;

    mapInstance.current = L.map(mapRef.current, { zoomControl: true, attributionControl: true })
      .setView([simulatedRoute[7].lat, simulatedRoute[7].lng], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(mapInstance.current);

    const routeLatLngs = simulatedRoute.map(p => [p.lat, p.lng]);
    L.polyline(routeLatLngs, { color: '#3b82f6', weight: 4, opacity: 0.8, dashArray: '8,6' }).addTo(mapInstance.current);

    const pickupIcon = L.divIcon({
      html: `<div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#22c55e,#16a34a);display:flex;align-items:center;justify-content:center;color:white;font-size:18px;box-shadow:0 3px 12px rgba(34,197,94,0.5);border:3px solid white;">🏠</div>`,
      className: '', iconSize: [36, 36], iconAnchor: [18, 18],
    });
    L.marker([pickupCoords.lat, pickupCoords.lng], { icon: pickupIcon })
      .addTo(mapInstance.current).bindPopup(`<b>Pickup Location</b><br/>${currentParent.address}`);

    const schoolIcon = L.divIcon({
      html: `<div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#f59e0b,#d97706);display:flex;align-items:center;justify-content:center;color:white;font-size:18px;box-shadow:0 3px 12px rgba(245,158,11,0.5);border:3px solid white;">🏫</div>`,
      className: '', iconSize: [36, 36], iconAnchor: [18, 18],
    });
    L.marker([schoolCoords.lat, schoolCoords.lng], { icon: schoolIcon })
      .addTo(mapInstance.current).bindPopup(`<b>${pickupSchool?.name || 'School'}</b><br/>${pickupSchool?.address || ''}`);

    const vehicleIcon = L.divIcon({
      html: `<div style="width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#1d4ed8);display:flex;align-items:center;justify-content:center;color:white;font-size:20px;box-shadow:0 4px 16px rgba(59,130,246,0.6);border:3px solid white;">🚐</div>`,
      className: '', iconSize: [42, 42], iconAnchor: [21, 21],
    });
    vehicleMarker.current = L.marker([simulatedRoute[0].lat, simulatedRoute[0].lng], { icon: vehicleIcon })
      .addTo(mapInstance.current).bindPopup(`<b>${myVehicle?.type || 'Vehicle'}</b><br/>${myVehicle?.licensePlate || ''}<br/>Driver: ${myDriver?.name || ''}`);

    mapInstance.current.fitBounds(routeLatLngs, { padding: [50, 50] });

    return () => { if (mapInstance.current) { mapInstance.current.remove(); mapInstance.current = null; } };
  }, []);

  // Vehicle movement
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setPosIndex(prev => {
          const next = prev + 1;
          if (next >= simulatedRoute.length) { setIsPlaying(false); return simulatedRoute.length - 1; }
          const pos = simulatedRoute[next];
          setCurrentPos(pos);
          if (vehicleMarker.current) vehicleMarker.current.setLatLng([pos.lat, pos.lng]);
          return next;
        });
      }, 2000);
    } else { clearInterval(intervalRef.current); }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false); setPosIndex(0); setCurrentPos(simulatedRoute[0]);
    setShowApproachingAlert(false); setAlertDismissed(false);
    setTimeline([{ id: 1, event: 'Route assigned', time: '06:15', icon: '📋', type: 'info' }]);
    if (vehicleMarker.current) vehicleMarker.current.setLatLng([simulatedRoute[0].lat, simulatedRoute[0].lng]);
  };

  return (
    <DashboardLayout role="parent" title="Track Vehicle" subtitle="Real-time vehicle tracking">
      {/* VEHICLE APPROACHING ALERT */}
      {showApproachingAlert && !alertDismissed && (
        <div className="animate-fade-in" style={{
          padding: '1rem 1.5rem', marginBottom: '1.25rem',
          borderRadius: 'var(--radius-lg)',
          background: 'linear-gradient(135deg, #fef3c7, #fde68a)',
          border: '2px solid #f59e0b',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: '0 4px 20px rgba(245, 158, 11, 0.3)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: 48, height: 48, borderRadius: 'var(--radius-md)',
              background: '#f59e0b', color: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.3rem', animation: 'pulse 1.5s infinite',
            }}>
              🚌
            </div>
            <div>
              <h3 style={{ fontWeight: 800, fontSize: '1.05rem', color: '#92400e' }}>
                ⚡ Vehicle Approaching!
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#a16207', marginTop: '0.15rem' }}>
                Driver is <strong>{distToPickup.toFixed(1)} km</strong> away. Please prepare your child for pickup.
              </p>
            </div>
          </div>
          <button
            onClick={() => setAlertDismissed(true)}
            style={{
              padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)',
              border: '1px solid #d97706', background: 'rgba(255,255,255,0.7)',
              color: '#92400e', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer',
            }}
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Stats */}
      <div className="stats-grid" style={{ marginBottom: '1.25rem' }}>
        <div className="stat-card animate-fade-in">
          <div className="stat-card-icon blue"><Bus /></div>
          <div className="stat-card-info">
            <h3>Vehicle</h3>
            <div className="value" style={{ fontSize: '0.95rem' }}>{myVehicle?.type}</div>
            <div className="trend up" style={{ fontFamily: 'monospace' }}>{myVehicle?.licensePlate}</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in">
          <div className="stat-card-icon green"><Gauge /></div>
          <div className="stat-card-info">
            <h3>Speed</h3>
            <div className="value">{speed} km/h</div>
            <div className="trend up">{isPlaying ? 'Moving' : 'Stopped'}</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in">
          <div className="stat-card-icon amber"><MapPin /></div>
          <div className="stat-card-info">
            <h3>To Pickup</h3>
            <div className="value">{distToPickup.toFixed(1)} km</div>
            <div className="trend up">{distToPickup <= 2 ? '⚡ Approaching!' : 'En route'}</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in">
          <div className="stat-card-icon purple"><Navigation /></div>
          <div className="stat-card-info">
            <h3>Progress</h3>
            <div className="value">{progressPercent}%</div>
            <div className="trend up">{posIndex === simulatedRoute.length - 1 ? 'Arrived!' : 'En route'}</div>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="data-card animate-fade-in" style={{ marginBottom: '1.25rem' }}>
        <div className="data-card-header">
          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Navigation size={20} style={{ color: 'var(--primary-500)' }} /> Live Vehicle Tracking
            </h3>
            <p className="subtitle">{myDriver?.name} • {myRoute?.name}</p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}
              onClick={() => setIsPlaying(!isPlaying)}>
              {isPlaying ? <><Pause size={15} /> Pause</> : <><Play size={15} /> Simulate</>}
            </button>
            <button className="btn btn-primary" style={{
              padding: '0.5rem 1rem', fontSize: '0.82rem',
              background: 'transparent', color: 'var(--gray-600)', border: '1px solid var(--gray-200)',
            }} onClick={handleReset}>
              <RotateCcw size={15} /> Reset
            </button>
          </div>
        </div>
        <div style={{ padding: '0 1.5rem 1.5rem' }}>
          <div style={{ height: 6, borderRadius: 3, background: 'var(--gray-100)', marginBottom: '1rem', overflow: 'hidden' }}>
            <div style={{ height: '100%', borderRadius: 3, background: 'linear-gradient(90deg, #3b82f6, #22c55e)', width: `${progressPercent}%`, transition: 'width 500ms ease' }} />
          </div>
          <div ref={mapRef} style={{ height: 400, borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--gray-200)' }} />
          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem', fontSize: '0.78rem', color: 'var(--gray-500)', flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#3b82f6', display: 'inline-block' }} /> Vehicle
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} /> Pickup
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }} /> School
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <span style={{ width: 12, height: 12, borderRadius: 0, background: 'transparent', borderTop: '2px dashed #3b82f6', display: 'inline-block' }} /> Route
            </span>
          </div>
        </div>
      </div>

      {/* Bottom: Timeline + Children */}
      <div className="grid-2">
        {/* Notification Timeline */}
        <div className="data-card animate-fade-in">
          <div className="data-card-header">
            <div>
              <h3>Trip Timeline</h3>
              <p className="subtitle">Live updates</p>
            </div>
          </div>
          <div style={{ padding: '0 1.5rem 1.5rem' }}>
            {[...timeline].reverse().map((event, i) => {
              const colors = {
                info: 'var(--gray-100)',
                start: 'var(--primary-100)',
                approaching: '#fef3c7',
                pickup: 'var(--success-100)',
                dropoff: 'var(--primary-100)',
              };
              return (
                <div key={event.id} style={{ display: 'flex', gap: '0.85rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 20 }}>
                    <div style={{
                      width: 12, height: 12, borderRadius: '50%', flexShrink: 0,
                      background: i === 0 ? 'var(--primary-500)' : 'var(--gray-300)',
                      border: i === 0 ? '3px solid var(--primary-200)' : '2px solid var(--gray-200)',
                    }} />
                    {i < timeline.length - 1 && <div style={{ width: 2, flex: 1, minHeight: 30, background: 'var(--gray-200)' }} />}
                  </div>
                  <div style={{
                    flex: 1, paddingBottom: '1rem',
                    padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-md)',
                    background: colors[event.type] || 'var(--gray-50)',
                    marginBottom: '0.5rem',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <span style={{ fontSize: '1rem' }}>{event.icon}</span>
                      <span style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--gray-800)' }}>{event.event}</span>
                    </div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--gray-500)' }}>{event.time}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Children & Driver */}
        <div className="data-card animate-fade-in">
          <div className="data-card-header">
            <div>
              <h3>Children on Board</h3>
              <p className="subtitle">{myChildren.length} of your children</p>
            </div>
          </div>
          <div style={{ padding: '0 1.5rem 1.5rem' }}>
            {myChildren.map(child => (
              <div key={child.id} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '0.85rem', borderRadius: 'var(--radius-md)',
                background: 'var(--gray-50)', border: '1px solid var(--gray-100)', marginBottom: '0.5rem',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <span style={{ fontSize: '1.5rem' }}>{child.avatar}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--gray-800)' }}>{child.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>{child.school}</div>
                  </div>
                </div>
                <span className="status-badge active">On Board</span>
              </div>
            ))}
            <div style={{
              marginTop: '1rem', padding: '0.85rem', borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, var(--primary-50), #eff6ff)',
              border: '1px solid var(--primary-100)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <span style={{ fontSize: '1.5rem' }}>{myDriver?.avatar}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--gray-800)' }}>Driver: {myDriver?.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>{myDriver?.phone}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
