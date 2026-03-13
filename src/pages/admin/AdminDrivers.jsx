import DashboardLayout from '../../components/DashboardLayout';
import { drivers, vehicles, routes } from '../../data/mockData';
import { Plus, Star } from 'lucide-react';

export default function AdminDrivers() {
  const getVehicleName = (vehicleId) => {
    const v = vehicles.find(v => v.id === vehicleId);
    return v ? `${v.type} (${v.licensePlate})` : 'Unassigned';
  };

  return (
    <DashboardLayout role="admin" title="Drivers" subtitle="Manage all transport drivers">
      <div className="data-card animate-fade-in">
        <div className="data-card-header">
          <div>
            <h3>All Drivers</h3>
            <p className="subtitle">{drivers.length} drivers registered</p>
          </div>
          <div className="data-card-actions">
            <button className="btn btn-primary">
              <Plus size={16} /> Add Driver
            </button>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Driver Name</th>
              <th>Vehicle Assigned</th>
              <th>Route Assigned</th>
              <th>Rating</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map((driver) => (
              <tr key={driver.id}>
                <td>
                  <div className="name-cell">
                    <div className="avatar">{driver.avatar}</div>
                    <div className="name-text">
                      <div className="primary">{driver.name}</div>
                      <div className="secondary">{driver.phone}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div style={{ fontWeight: 500, color: 'var(--gray-800)' }}>{getVehicleName(driver.vehicleId)}</div>
                </td>
                <td>{driver.route}</td>
                <td>
                  <div className="rating">
                    <Star size={14} />
                    {driver.rating}
                  </div>
                </td>
                <td>
                  <span className={`status-badge ${driver.status}`}>
                    {driver.status === 'on-trip' ? 'On Trip' : driver.status.charAt(0).toUpperCase() + driver.status.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
