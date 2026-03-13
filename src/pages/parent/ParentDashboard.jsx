import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/DashboardLayout';
import { parents, students, drivers, vehicles, routes, notifications } from '../../data/mockData';
import {
  Users, Baby, MapPin, Navigation, Bell, Star, Phone,
  Bus, Route, Clock, ChevronRight, Plus, Shield
} from 'lucide-react';

const currentParent = parents[0]; // Nomsa Khumalo
const myChildren = students.filter(s => s.parentId === currentParent.id);
const myDriver = drivers.find(d => d.id === currentParent.assignedDriver);
const myVehicle = myDriver ? vehicles.find(v => v.id === myDriver.vehicleId) : null;
const myRoute = routes.find(r => r.driver === myDriver?.id);
const myNotifications = notifications.filter(n => n.for.includes(currentParent.id) && !n.read);

export default function ParentDashboard() {
  const navigate = useNavigate();

  return (
    <DashboardLayout role="parent" title="Parent Dashboard" subtitle={`Welcome, ${currentParent.name}`}>
      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card animate-fade-in delay-1">
          <div className="stat-card-icon green"><Baby /></div>
          <div className="stat-card-info">
            <h3>My Children</h3>
            <div className="value">{myChildren.length}</div>
            <div className="trend up">All enrolled</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in delay-2">
          <div className="stat-card-icon blue"><Bus /></div>
          <div className="stat-card-info">
            <h3>My Driver</h3>
            <div className="value" style={{ fontSize: '1rem' }}>{myDriver?.name || '—'}</div>
            <div className="trend up"><Star size={14} /> {myDriver?.rating} rated</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in delay-3">
          <div className="stat-card-icon amber"><Route /></div>
          <div className="stat-card-info">
            <h3>Route</h3>
            <div className="value" style={{ fontSize: '1rem' }}>{myRoute?.name?.replace('Route A - ', '') || '—'}</div>
            <div className="trend up"><MapPin size={14} /> {myRoute?.distance}</div>
          </div>
        </div>
        <div className="stat-card animate-fade-in delay-4">
          <div className="stat-card-icon purple"><Bell /></div>
          <div className="stat-card-info">
            <h3>Unread Alerts</h3>
            <div className="value">{myNotifications.length}</div>
            <div className="trend up">New updates</div>
          </div>
        </div>
      </div>

      {/* Children cards + Driver info */}
      <div className="grid-2">
        {/* My Children */}
        <div className="data-card animate-fade-in">
          <div className="data-card-header">
            <div>
              <h3>My Children</h3>
              <p className="subtitle">{myChildren.length} enrolled</p>
            </div>
            <button className="btn btn-primary" onClick={() => navigate('/parent/add-child')}>
              <Plus size={16} /> Add Child
            </button>
          </div>
          <div style={{ padding: '0 1.5rem 1.5rem' }}>
            {myChildren.map((child) => (
              <div key={child.id} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '1rem', borderRadius: 'var(--radius-md)',
                background: 'var(--gray-50)', border: '1px solid var(--gray-100)',
                marginBottom: '0.65rem',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ fontSize: '1.8rem' }}>{child.avatar}</span>
                  <div>
                    <h4 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--gray-900)' }}>{child.name}</h4>
                    <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>{child.school} • {child.grade}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span className="status-badge active">Safe</span>
                  <ChevronRight size={16} style={{ color: 'var(--gray-300)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Driver & Vehicle Info */}
        <div className="data-card animate-fade-in">
          <div className="data-card-header">
            <div>
              <h3>Driver & Vehicle Info</h3>
              <p className="subtitle">Your assigned transport</p>
            </div>
          </div>
          <div style={{ padding: '0 1.5rem 1.5rem' }}>
            {/* Driver card */}
            <div style={{
              background: 'linear-gradient(135deg, var(--primary-50), #eff6ff)',
              borderRadius: 'var(--radius-lg)', padding: '1.25rem',
              border: '1px solid var(--primary-100)', marginBottom: '1rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '2rem' }}>{myDriver?.avatar}</span>
                <div>
                  <h4 style={{ fontWeight: 700, color: 'var(--gray-900)' }}>{myDriver?.name}</h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.15rem' }}>
                    <Star size={14} style={{ color: '#f59e0b', fill: '#f59e0b' }} />
                    <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-600)' }}>{myDriver?.rating}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--gray-400)' }}>• {myDriver?.totalTrips} trips</span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.78rem', color: 'var(--gray-500)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Phone size={13} /> {myDriver?.phone}
                </span>
              </div>
            </div>

            {/* Vehicle card */}
            <div style={{
              background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)',
              padding: '1.25rem', border: '1px solid var(--gray-100)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.75rem' }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 'var(--radius-md)',
                  background: 'var(--success-50)', color: 'var(--success-600)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Bus size={24} />
                </div>
                <div>
                  <h4 style={{ fontWeight: 700, color: 'var(--gray-900)' }}>{myVehicle?.type}</h4>
                  <span style={{ fontFamily: 'monospace', fontSize: '0.82rem', fontWeight: 700, color: 'var(--gray-600)' }}>
                    {myVehicle?.licensePlate}
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.78rem', color: 'var(--gray-500)' }}>
                <span>{myVehicle?.color} • {myVehicle?.year}</span>
                <span>{myVehicle?.capacity} seats</span>
              </div>
            </div>

            {/* Track button */}
            <button
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', marginTop: '1rem', padding: '0.75rem' }}
              onClick={() => navigate('/parent/track')}
            >
              <Navigation size={16} /> Track Vehicle Live
            </button>
          </div>
        </div>
      </div>

      {/* Recent Notifications */}
      <div className="data-card animate-fade-in" style={{ marginTop: '1.5rem' }}>
        <div className="data-card-header">
          <div>
            <h3>Recent Notifications</h3>
            <p className="subtitle">{myNotifications.length} unread</p>
          </div>
          <button className="btn btn-primary" style={{ background: 'transparent', color: 'var(--primary-600)' }} onClick={() => navigate('/parent/notifications')}>
            View All <ChevronRight size={16} />
          </button>
        </div>
        <div className="activity-feed" style={{ padding: '0 1.5rem 1rem' }}>
          {notifications.filter(n => n.for.includes(currentParent.id)).slice(0, 3).map(notif => (
            <div className="activity-item" key={notif.id}>
              <div className={`activity-icon ${notif.type}`}>
                {notif.type === 'pickup' ? '✅' : notif.type === 'delay' ? '⚠️' : notif.type === 'arrival' ? '🏫' : '🔔'}
              </div>
              <div className="activity-info">
                <h4>{notif.title}</h4>
                <p>{notif.message}</p>
                <div className="time">
                  {new Date(notif.timestamp).toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
