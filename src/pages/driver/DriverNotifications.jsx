import DashboardLayout from '../../components/DashboardLayout';
import { notifications } from '../../data/mockData';
import { CheckCheck } from 'lucide-react';

const notifIcons = {
  pickup: '✅',
  delay: '⚠️',
  arrival: '🏫',
  alert: '🔔',
  info: 'ℹ️',
};

export default function DriverNotifications() {
  const driverNotifs = notifications.filter(n => n.for.includes('drv-001'));

  return (
    <DashboardLayout role="driver" title="Notifications" subtitle={`${driverNotifs.filter(n => !n.read).length} unread`}>
      <div className="data-card animate-fade-in">
        <div className="data-card-header">
          <div>
            <h3>Your Notifications</h3>
            <p className="subtitle">{driverNotifs.length} total</p>
          </div>
          <div className="data-card-actions">
            <button className="btn btn-secondary">
              <CheckCheck size={16} /> Mark All Read
            </button>
          </div>
        </div>
        <div className="notification-list">
          {driverNotifs.length > 0 ? (
            driverNotifs.map((notif) => (
              <div className={`notification-item ${!notif.read ? 'unread' : ''}`} key={notif.id}>
                <div className={`activity-icon ${notif.type}`}>
                  {notifIcons[notif.type]}
                </div>
                <div className="activity-info" style={{ flex: 1 }}>
                  <h4>{notif.title}</h4>
                  <p>{notif.message}</p>
                  <div className="time">
                    {new Date(notif.timestamp).toLocaleString('en-ZA', {
                      day: 'numeric',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
                {!notif.read && (
                  <div style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: 'var(--success-500)',
                    flexShrink: 0,
                    marginTop: '0.5rem',
                  }} />
                )}
              </div>
            ))
          ) : (
            <div className="empty-state">
              <h3>No notifications</h3>
              <p>You're all caught up!</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
