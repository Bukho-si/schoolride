import DashboardLayout from '../../components/DashboardLayout';
import { vehicles, drivers } from '../../data/mockData';
import { Plus, Truck, Wrench, Wifi, WifiOff } from 'lucide-react';

export default function AdminVehicles() {
  const getDriverName = (driverId) => {
    if (!driverId) return 'Unassigned';
    return drivers.find(d => d.id === driverId)?.name || 'Unassigned';
  };

  const statusConfig = {
    online: { label: 'Online', class: 'active' },
    offline: { label: 'Offline', class: 'inactive' },
    maintenance: { label: 'Maintenance', class: 'scheduled' },
  };

  const onlineCount = vehicles.filter(v => v.status === 'online').length;
  const maintenanceCount = vehicles.filter(v => v.status === 'maintenance').length;

  return (
    <DashboardLayout role="admin" title="Vehicles" subtitle="Fleet management and vehicle tracking">
      {/* Quick stats */}
      <div className="stats-grid" style={{ marginBottom: '1.5rem' }}>
        <div className="stat-card">
          <div className="stat-card-icon blue"><Truck /></div>
          <div className="stat-card-info">
            <h3>Total Vehicles</h3>
            <div className="value">{vehicles.length}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon green"><Wifi /></div>
          <div className="stat-card-info">
            <h3>Online</h3>
            <div className="value">{onlineCount}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon amber"><Wrench /></div>
          <div className="stat-card-info">
            <h3>In Maintenance</h3>
            <div className="value">{maintenanceCount}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon red"><WifiOff /></div>
          <div className="stat-card-info">
            <h3>Offline</h3>
            <div className="value">{vehicles.filter(v => v.status === 'offline').length}</div>
          </div>
        </div>
      </div>

      <div className="data-card animate-fade-in">
        <div className="data-card-header">
          <div>
            <h3>All Vehicles</h3>
            <p className="subtitle">{vehicles.length} vehicles in fleet</p>
          </div>
          <div className="data-card-actions">
            <button className="btn btn-primary">
              <Plus size={16} /> Add Vehicle
            </button>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Vehicle Type</th>
              <th>License Plate</th>
              <th>Capacity</th>
              <th>Assigned Driver</th>
              <th>Mileage</th>
              <th>Last Service</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((vehicle) => {
              const sc = statusConfig[vehicle.status] || statusConfig.offline;
              return (
                <tr key={vehicle.id}>
                  <td>
                    <div className="name-cell">
                      <div className="avatar" style={{ background: 'var(--primary-50)', color: 'var(--primary-600)', fontSize: '0.85rem' }}>
                        <Truck size={18} />
                      </div>
                      <div className="name-text">
                        <div className="primary">{vehicle.type}</div>
                        <div className="secondary">{vehicle.color} • {vehicle.year}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontWeight: 700, fontFamily: 'monospace', fontSize: '0.9rem', letterSpacing: '0.02em' }}>
                    {vehicle.licensePlate}
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <span style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--gray-900)' }}>{vehicle.capacity}</span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>seats</span>
                    </div>
                  </td>
                  <td>{getDriverName(vehicle.assignedDriver)}</td>
                  <td style={{ color: 'var(--gray-600)' }}>{vehicle.mileage.toLocaleString()} km</td>
                  <td style={{ color: 'var(--gray-600)' }}>{vehicle.lastService}</td>
                  <td>
                    <span className={`status-badge ${sc.class}`}>{sc.label}</span>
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
