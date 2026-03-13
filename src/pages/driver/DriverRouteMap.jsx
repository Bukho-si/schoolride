import DashboardLayout from '../../components/DashboardLayout';
import { drivers, routes, students } from '../../data/mockData';
import { MapPin, Navigation, Clock, Route, ArrowRight } from 'lucide-react';

const currentDriver = drivers[0];
const currentRoute = routes.find(r => r.driver === currentDriver.id);
const assignedStudents = students.filter(s => s.driverId === currentDriver.id);

export default function DriverRouteMap() {
  return (
    <DashboardLayout role="driver" title="Route Map" subtitle={currentRoute?.name || 'No route assigned'}>
      {/* Map area */}
      <div className="data-card animate-fade-in" style={{ marginBottom: '1.5rem' }}>
        <div className="data-card-header">
          <div>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Navigation size={20} style={{ color: 'var(--success-500)' }} /> Route Map
            </h3>
            <p className="subtitle">{currentRoute?.distance} • {currentRoute?.estimatedTime} estimated</p>
          </div>
          <span className={`status-badge ${currentRoute?.status}`}>
            {currentRoute?.status?.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
          </span>
        </div>
        <div style={{ padding: '0 1.5rem 1.5rem' }}>
          <div className="map-placeholder" style={{ height: '380px' }}>
            <MapPin size={56} />
            <p style={{ fontSize: '1rem', fontWeight: 600 }}>Route Map View</p>
            <p className="sub">{currentRoute?.name}</p>
            <p className="sub" style={{ marginTop: '0.5rem' }}>
              {currentRoute?.stops.length} stops • {assignedStudents.length} children to pick up
            </p>
          </div>
        </div>
      </div>

      {/* Detailed route stops */}
      <div className="data-card animate-fade-in">
        <div className="data-card-header">
          <div>
            <h3>Route Stops</h3>
            <p className="subtitle">{currentRoute?.stops.length} stops in sequence</p>
          </div>
        </div>
        <div style={{ padding: '0 1.5rem 1.5rem' }}>
          {currentRoute?.stops.map((stop, i) => {
            const isFirst = i === 0;
            const isLast = i === currentRoute.stops.length - 1;
            // Find students at this stop's school
            const studentsAtStop = assignedStudents.filter(s =>
              s.school.toLowerCase().includes(stop.toLowerCase().split(' ')[0]) ||
              stop.toLowerCase().includes(s.school.toLowerCase().split(' ')[0])
            );

            return (
              <div key={i} style={{ display: 'flex', gap: '1rem' }}>
                {/* Timeline line */}
                <div style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', width: 32,
                }}>
                  <div style={{
                    width: 14, height: 14, borderRadius: '50%', flexShrink: 0,
                    background: isFirst ? 'var(--success-500)' : isLast ? 'var(--danger-500)' : 'var(--primary-500)',
                    border: '3px solid',
                    borderColor: isFirst ? 'var(--success-100)' : isLast ? 'var(--danger-50)' : 'var(--primary-100)',
                  }} />
                  {!isLast && (
                    <div style={{
                      width: 2, flex: 1, minHeight: 40,
                      background: 'var(--gray-200)',
                    }} />
                  )}
                </div>

                {/* Stop content */}
                <div style={{
                  flex: 1, paddingBottom: isLast ? 0 : '1.25rem',
                }}>
                  <div style={{
                    background: 'var(--bg-card)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1rem 1.25rem',
                    border: '1px solid var(--gray-100)',
                    boxShadow: 'var(--shadow-sm)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <h4 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--gray-900)' }}>{stop}</h4>
                        <span style={{
                          fontSize: '0.75rem', fontWeight: 600,
                          color: isFirst ? 'var(--success-600)' : isLast ? 'var(--danger-600)' : 'var(--primary-600)',
                        }}>
                          {isFirst ? 'Pickup start — 06:30' : isLast ? 'Final drop-off — 07:05' : `Stop ${i} — 06:${30 + i * 10}`}
                        </span>
                      </div>
                      {studentsAtStop.length > 0 && (
                        <div style={{
                          padding: '0.25rem 0.65rem',
                          borderRadius: 'var(--radius-full)',
                          background: 'var(--primary-50)',
                          color: 'var(--primary-700)',
                          fontSize: '0.72rem', fontWeight: 600,
                        }}>
                          {studentsAtStop.length} student{studentsAtStop.length > 1 ? 's' : ''}
                        </div>
                      )}
                    </div>

                    {studentsAtStop.length > 0 && (
                      <div style={{ marginTop: '0.65rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {studentsAtStop.map(s => (
                          <span key={s.id} style={{
                            display: 'inline-flex', alignItems: 'center', gap: '0.3rem',
                            padding: '0.25rem 0.6rem', borderRadius: 'var(--radius-full)',
                            background: 'var(--gray-50)', border: '1px solid var(--gray-200)',
                            fontSize: '0.75rem', fontWeight: 500, color: 'var(--gray-700)',
                          }}>
                            {s.avatar} {s.name}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
