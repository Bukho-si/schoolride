import DashboardLayout from '../../components/DashboardLayout';
import { stats, revenueData, tripsByDay, notifications, drivers, routes as routeData, vehicles } from '../../data/mockData';
import {
  Users, Bus, GraduationCap, Route, TrendingUp, Star,
  Clock, CheckCircle, AlertTriangle, MapPin, Truck, Navigation
} from 'lucide-react';

export default function AdminDashboard() {
  const unreadNotifications = notifications.filter(n => !n.read && n.for.includes('admin'));
  const activeDrivers = drivers.filter(d => d.status === 'active' || d.status === 'on-trip');
  const maxRevenue = Math.max(...revenueData.map(d => d.revenue));
  const maxTrips = Math.max(...tripsByDay.map(d => d.trips));

  const notifIcons = {
    pickup: '✅',
    delay: '⚠️',
    arrival: '🏫',
    alert: '🔔',
    info: 'ℹ️',
  };

  return (
    <DashboardLayout role="admin" title="Admin Dashboard" subtitle="Welcome back! Here's your overview.">
      {/* Stats Grid — the 4 primary stats */}
      <div className="stats-grid">
        <div className="stat-card animate-fade-in delay-1">
          <div className="stat-card-icon green">
            <Bus />
          </div>
          <div className="stat-card-info">
            <h3>Active Drivers</h3>
            <div className="value">{stats.activeDrivers}</div>
            <div className="trend up">
              <CheckCircle size={14} /> of {stats.totalDrivers} total
            </div>
          </div>
        </div>

        <div className="stat-card animate-fade-in delay-2">
          <div className="stat-card-icon blue">
            <GraduationCap />
          </div>
          <div className="stat-card-info">
            <h3>Students Registered</h3>
            <div className="value">{stats.totalStudents}</div>
            <div className="trend up">
              <TrendingUp size={14} /> +2 this month
            </div>
          </div>
        </div>

        <div className="stat-card animate-fade-in delay-3">
          <div className="stat-card-icon amber">
            <Route />
          </div>
          <div className="stat-card-info">
            <h3>Active Routes</h3>
            <div className="value">{stats.totalRoutes}</div>
            <div className="trend up">
              <MapPin size={14} /> 2 in progress
            </div>
          </div>
        </div>

        <div className="stat-card animate-fade-in delay-4">
          <div className="stat-card-icon purple">
            <Truck />
          </div>
          <div className="stat-card-info">
            <h3>Vehicles Online</h3>
            <div className="value">{stats.vehiclesOnline}</div>
            <div className="trend up">
              <CheckCircle size={14} /> of {stats.totalVehicles} total
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid-2">
        <div className="chart-card">
          <h3>Revenue Overview</h3>
          <p className="subtitle">Monthly revenue from transport fees</p>
          <div className="bar-chart">
            {revenueData.map((d) => (
              <div className="bar-group" key={d.month}>
                <div className="bar-value">R{(d.revenue / 1000).toFixed(0)}k</div>
                <div
                  className="bar"
                  style={{
                    height: `${(d.revenue / maxRevenue) * 140}px`,
                    background: `linear-gradient(180deg, #3b82f6, #1d4ed8)`,
                  }}
                />
                <div className="bar-label">{d.month}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3>Trips This Week</h3>
          <p className="subtitle">Daily trip breakdown</p>
          <div className="bar-chart">
            {tripsByDay.map((d) => (
              <div className="bar-group" key={d.day}>
                <div className="bar-value">{d.trips}</div>
                <div
                  className="bar"
                  style={{
                    height: `${(d.trips / maxTrips) * 140}px`,
                    background: `linear-gradient(180deg, #22c55e, #15803d)`,
                  }}
                />
                <div className="bar-label">{d.day}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity & Active Drivers */}
      <div className="grid-2">
        <div className="data-card">
          <div className="data-card-header">
            <div>
              <h3>Recent Activity</h3>
              <p className="subtitle">Latest notifications and events</p>
            </div>
          </div>
          <div className="activity-feed" style={{ padding: '0.5rem 1.5rem' }}>
            {notifications.slice(0, 5).map((notif) => (
              <div className="activity-item" key={notif.id}>
                <div className={`activity-icon ${notif.type}`}>
                  {notifIcons[notif.type]}
                </div>
                <div className="activity-info">
                  <h4>{notif.title}</h4>
                  <p>{notif.message}</p>
                  <div className="time">
                    {new Date(notif.timestamp).toLocaleTimeString('en-ZA', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="data-card">
          <div className="data-card-header">
            <div>
              <h3>Active Drivers</h3>
              <p className="subtitle">{activeDrivers.length} drivers on duty</p>
            </div>
          </div>
          <div style={{ padding: '0.5rem 1.5rem' }}>
            {activeDrivers.map((driver) => (
              <div className="activity-item" key={driver.id}>
                <div className="activity-icon info" style={{ fontSize: '1.3rem' }}>
                  {driver.avatar}
                </div>
                <div className="activity-info">
                  <h4>{driver.name}</h4>
                  <p>{driver.route}</p>
                  <div style={{ marginTop: '0.35rem' }}>
                    <span className={`status-badge ${driver.status}`}>
                      {driver.status === 'on-trip' ? 'On Trip' : 'Active'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
