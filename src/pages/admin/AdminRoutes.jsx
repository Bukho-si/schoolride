import DashboardLayout from '../../components/DashboardLayout';
import { routes, drivers, vehicles, students as allStudents } from '../../data/mockData';
import { Plus, MapPin, GraduationCap } from 'lucide-react';

export default function AdminRoutes() {
  const getDriverName = (driverId) => drivers.find(d => d.id === driverId)?.name || 'Unassigned';
  const getVehicleType = (vehicleId) => {
    const v = vehicles.find(v => v.id === vehicleId);
    return v ? `${v.type} (${v.licensePlate})` : 'N/A';
  };
  const getStudentNames = (studentIds) => {
    return studentIds.map(id => allStudents.find(s => s.id === id)?.name).filter(Boolean);
  };

  return (
    <DashboardLayout role="admin" title="Routes" subtitle="Manage transport routes">
      {/* Status summary */}
      <div className="stats-grid" style={{ marginBottom: '1.5rem' }}>
        <div className="stat-card">
          <div className="stat-card-icon blue"><MapPin /></div>
          <div className="stat-card-info">
            <h3>Total Routes</h3>
            <div className="value">{routes.length}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon green"><MapPin /></div>
          <div className="stat-card-info">
            <h3>In Progress</h3>
            <div className="value">{routes.filter(r => r.status === 'in-progress').length}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon amber"><MapPin /></div>
          <div className="stat-card-info">
            <h3>Scheduled</h3>
            <div className="value">{routes.filter(r => r.status === 'scheduled').length}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon purple"><MapPin /></div>
          <div className="stat-card-info">
            <h3>Completed</h3>
            <div className="value">{routes.filter(r => r.status === 'completed').length}</div>
          </div>
        </div>
      </div>

      <div className="data-card animate-fade-in">
        <div className="data-card-header">
          <div>
            <h3>All Routes</h3>
            <p className="subtitle">{routes.length} routes configured</p>
          </div>
          <div className="data-card-actions">
            <button className="btn btn-primary">
              <Plus size={16} /> Add Route
            </button>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Route</th>
              <th>Driver</th>
              <th>Vehicle</th>
              <th>Assigned Children</th>
              <th>Destination School</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((route) => {
              const childNames = getStudentNames(route.students);
              return (
                <tr key={route.id}>
                  <td>
                    <div className="name-cell">
                      <div className="avatar" style={{ background: 'var(--primary-50)', color: 'var(--primary-600)', fontSize: '0.85rem' }}>
                        <MapPin size={18} />
                      </div>
                      <div className="name-text">
                        <div className="primary">{route.name}</div>
                        <div className="secondary">{route.distance} • {route.estimatedTime}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontWeight: 500, color: 'var(--gray-800)' }}>{getDriverName(route.driver)}</td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--gray-700)' }}>{getVehicleType(route.vehicleId)}</td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                      {childNames.map((name, i) => (
                        <span key={i} style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--gray-700)' }}>
                          <GraduationCap size={12} style={{ color: 'var(--primary-400)' }} />
                          {name}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600, color: 'var(--gray-800)' }}>
                      🏫 {route.destinationSchool}
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${route.status}`}>
                      {route.status.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
