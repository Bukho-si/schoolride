import DashboardLayout from '../../components/DashboardLayout';
import { livePositions, drivers, vehicles, routes } from '../../data/mockData';
import { Navigation, MapPin, Clock, Gauge, Radio } from 'lucide-react';

export default function AdminTracking() {
  const getDriver = (driverId) => drivers.find(d => d.id === driverId);
  const getVehicle = (vehicleId) => vehicles.find(v => v.id === vehicleId);
  const getRoute = (routeId) => routes.find(r => r.id === routeId);

  const statusColors = {
    moving: { bg: 'var(--success-50)', color: 'var(--success-600)', label: '● Moving' },
    stopped: { bg: 'var(--warning-50)', color: 'var(--warning-600)', label: '● Stopped' },
    parked: { bg: 'var(--gray-100)', color: 'var(--gray-600)', label: '● Parked' },
  };

  return (
    <DashboardLayout role="admin" title="Live Tracking" subtitle="Real-time vehicle and driver tracking">
      {/* Map area */}
      <div className="data-card animate-fade-in" style={{ marginBottom: '1.5rem' }}>
        <div className="data-card-header">
          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Navigation size={20} style={{ color: 'var(--primary-500)' }} /> Live Map
            </h3>
            <p className="subtitle">{livePositions.length} vehicles being tracked</p>
          </div>
          <div className="data-card-actions">
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
              padding: '0.4rem 0.85rem', borderRadius: 'var(--radius-full)',
              background: 'var(--success-50)', color: 'var(--success-700)',
              fontSize: '0.78rem', fontWeight: 600,
            }}>
              <Radio size={14} /> Live
            </span>
          </div>
        </div>
        <div style={{ padding: '0 1.5rem 1.5rem' }}>
          <div className="map-placeholder" style={{ height: '340px' }}>
            <MapPin size={56} />
            <p style={{ fontSize: '1rem', fontWeight: 600 }}>Interactive Map View</p>
            <p className="sub">Live GPS tracking of {livePositions.length} active vehicles</p>
            <div style={{
              display: 'flex', gap: '1.5rem', marginTop: '0.75rem',
              fontSize: '0.78rem', color: 'var(--primary-500)'
            }}>
              <span>🟢 {livePositions.filter(p => p.status === 'moving').length} moving</span>
              <span>🟡 {livePositions.filter(p => p.status === 'stopped').length} stopped</span>
              <span>⚪ {livePositions.filter(p => p.status === 'parked').length} parked</span>
            </div>
          </div>
        </div>
      </div>

      {/* Vehicle tracking cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {livePositions.map((pos) => {
          const driver = getDriver(pos.driverId);
          const vehicle = getVehicle(pos.vehicleId);
          const route = getRoute(pos.routeId);
          const sc = statusColors[pos.status];

          return (
            <div className="data-card animate-fade-in" key={pos.vehicleId} style={{ marginBottom: 0 }}>
              <div style={{ padding: '1.25rem' }}>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 'var(--radius-md)',
                      background: 'var(--primary-50)', color: 'var(--primary-600)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Navigation size={22} />
                    </div>
                    <div>
                      <h4 style={{ fontWeight: 700, color: 'var(--gray-900)', fontSize: '0.95rem' }}>
                        {vehicle?.type || 'Vehicle'}
                      </h4>
                      <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)', fontFamily: 'monospace' }}>
                        {vehicle?.licensePlate}
                      </span>
                    </div>
                  </div>
                  <span style={{
                    padding: '0.3rem 0.75rem', borderRadius: 'var(--radius-full)',
                    background: sc.bg, color: sc.color,
                    fontSize: '0.75rem', fontWeight: 600,
                  }}>
                    {sc.label}
                  </span>
                </div>

                {/* Info grid */}
                <div className="child-details" style={{ gridTemplateColumns: '1fr 1fr' }}>
                  <div className="child-detail-item">
                    <div className="label">Driver</div>
                    <div className="value" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <span style={{ fontSize: '1rem' }}>{driver?.avatar}</span> {driver?.name}
                    </div>
                  </div>
                  <div className="child-detail-item">
                    <div className="label">Speed</div>
                    <div className="value" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Gauge size={14} /> {pos.speed} km/h
                    </div>
                  </div>
                  <div className="child-detail-item">
                    <div className="label">Route</div>
                    <div className="value" style={{ fontSize: '0.78rem' }}>{route?.name || '—'}</div>
                  </div>
                  <div className="child-detail-item">
                    <div className="label">Next Stop</div>
                    <div className="value" style={{ fontSize: '0.78rem' }}>{pos.nextStop}</div>
                  </div>
                </div>

                {/* Last update */}
                <div style={{
                  marginTop: '0.75rem', paddingTop: '0.75rem',
                  borderTop: '1px solid var(--gray-100)',
                  display: 'flex', alignItems: 'center', gap: '0.35rem',
                  fontSize: '0.72rem', color: 'var(--gray-400)',
                }}>
                  <Clock size={12} />
                  Last update: {new Date(pos.lastUpdate).toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}
                  &nbsp;• Heading {pos.heading}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
