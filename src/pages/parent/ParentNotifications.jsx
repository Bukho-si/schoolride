import DashboardLayout from '../../components/DashboardLayout';
import { notifications, parents } from '../../data/mockData';
import { Bell, CheckCircle, AlertTriangle, Info, MapPin, Bus, School, Clock } from 'lucide-react';

const currentParent = parents[0];
const myNotifications = notifications.filter(n => n.for.includes(currentParent.id));

const timelineConfig = {
  pickup: { icon: '✅', label: 'Child picked up', color: 'var(--success-500)', bg: 'var(--success-50)' },
  delay: { icon: '⚠️', label: 'Route delayed', color: '#f59e0b', bg: '#fef3c7' },
  arrival: { icon: '🏫', label: 'Arrived at school', color: 'var(--primary-500)', bg: 'var(--primary-50)' },
  alert: { icon: '🔔', label: 'Alert', color: '#ef4444', bg: '#fef2f2' },
  start: { icon: '🚌', label: 'Driver started route', color: 'var(--primary-500)', bg: 'var(--primary-50)' },
  approaching: { icon: '📍', label: 'Vehicle approaching', color: '#f59e0b', bg: '#fef3c7' },
  dropoff: { icon: '🏫', label: 'Dropped off at school', color: 'var(--success-500)', bg: 'var(--success-50)' },
};

// Generate a rich notification timeline mixing mock notifications with additional events
const allTimeline = [
  { id: 't1', type: 'start', title: 'Driver started route', message: 'James Mokoena started Route A - Sandton to Bryanston.', timestamp: '2026-03-11T06:30:00', read: true },
  ...myNotifications,
  { id: 't2', type: 'approaching', title: 'Vehicle approaching pickup', message: 'Driver is 1.8 km from your pickup location. Please prepare your child.', timestamp: '2026-03-11T06:42:00', read: false },
  { id: 't3', type: 'pickup', title: 'Lebo Khumalo picked up', message: 'Your child Lebo Khumalo has been picked up from 24 Rivonia Rd, Sandton.', timestamp: '2026-03-11T06:48:00', read: false },
  { id: 't4', type: 'pickup', title: 'Thandi Khumalo picked up', message: 'Your child Thandi Khumalo has been picked up from 24 Rivonia Rd, Sandton.', timestamp: '2026-03-11T06:48:00', read: false },
  { id: 't5', type: 'dropoff', title: 'Children dropped off at school', message: 'All your children have been safely dropped off at Bryanston Primary.', timestamp: '2026-03-11T07:05:00', read: false },
].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

export default function ParentNotifications() {
  return (
    <DashboardLayout role="parent" title="Notifications" subtitle="Transport timeline and updates">
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        {/* Summary */}
        <div className="stats-grid" style={{ marginBottom: '1.25rem', gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="stat-card animate-fade-in">
            <div className="stat-card-icon green"><CheckCircle /></div>
            <div className="stat-card-info">
              <h3>Pickups</h3>
              <div className="value">{allTimeline.filter(n => n.type === 'pickup').length}</div>
            </div>
          </div>
          <div className="stat-card animate-fade-in">
            <div className="stat-card-icon amber"><AlertTriangle /></div>
            <div className="stat-card-info">
              <h3>Alerts</h3>
              <div className="value">{allTimeline.filter(n => n.type === 'delay' || n.type === 'alert').length}</div>
            </div>
          </div>
          <div className="stat-card animate-fade-in">
            <div className="stat-card-icon blue"><Bell /></div>
            <div className="stat-card-info">
              <h3>Unread</h3>
              <div className="value">{allTimeline.filter(n => !n.read).length}</div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="data-card animate-fade-in">
          <div className="data-card-header">
            <div>
              <h3>Notification Timeline</h3>
              <p className="subtitle">Today's transport updates in order</p>
            </div>
          </div>
          <div style={{ padding: '0 1.5rem 1.5rem' }}>
            {allTimeline.map((notif, i) => {
              const config = timelineConfig[notif.type] || timelineConfig.alert;
              const isLast = i === allTimeline.length - 1;
              return (
                <div key={notif.id} style={{ display: 'flex', gap: '1rem', opacity: notif.read ? 0.65 : 1 }}>
                  {/* Timeline connector */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 36 }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                      background: config.bg, color: config.color,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1rem', border: `2px solid ${config.color}`,
                    }}>
                      {config.icon}
                    </div>
                    {!isLast && (
                      <div style={{ width: 2, flex: 1, minHeight: 24, background: 'var(--gray-200)' }} />
                    )}
                  </div>

                  {/* Content */}
                  <div style={{
                    flex: 1, paddingBottom: isLast ? 0 : '0.75rem', marginBottom: isLast ? 0 : '0.25rem',
                  }}>
                    <div style={{
                      padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)',
                      background: config.bg, border: `1px solid ${config.color}20`,
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                        <h4 style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--gray-900)' }}>
                          {notif.title}
                        </h4>
                        {!notif.read && (
                          <span style={{
                            width: 8, height: 8, borderRadius: '50%',
                            background: 'var(--primary-500)', flexShrink: 0,
                          }} />
                        )}
                      </div>
                      <p style={{ fontSize: '0.8rem', color: 'var(--gray-600)', marginBottom: '0.35rem', lineHeight: 1.4 }}>
                        {notif.message}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.72rem', color: 'var(--gray-400)' }}>
                        <Clock size={11} />
                        {new Date(notif.timestamp).toLocaleString('en-ZA', {
                          hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short',
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
