import DashboardLayout from '../../components/DashboardLayout';
import { parents, students, drivers } from '../../data/mockData';
import { Plus, Phone, Mail, MapPin } from 'lucide-react';

export default function AdminParents() {
  const getChildrenNames = (childIds) => {
    return childIds
      .map((id) => students.find((s) => s.id === id)?.name)
      .filter(Boolean)
      .join(', ');
  };

  const getDriverName = (driverId) => {
    return drivers.find((d) => d.id === driverId)?.name || 'Unassigned';
  };

  return (
    <DashboardLayout role="admin" title="Parents" subtitle="Manage parent accounts and contacts">
      <div className="data-card animate-fade-in">
        <div className="data-card-header">
          <div>
            <h3>All Parents</h3>
            <p className="subtitle">{parents.length} parents registered</p>
          </div>
          <div className="data-card-actions">
            <button className="btn btn-primary">
              <Plus size={16} /> Add Parent
            </button>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Parent</th>
              <th>Contact</th>
              <th>Address</th>
              <th>Children</th>
              <th>Assigned Driver</th>
            </tr>
          </thead>
          <tbody>
            {parents.map((parent) => (
              <tr key={parent.id}>
                <td>
                  <div className="name-cell">
                    <div className="avatar">{parent.avatar}</div>
                    <div className="name-text">
                      <div className="primary">{parent.name}</div>
                      <div className="secondary">{parent.email}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <span style={{ fontSize: '0.82rem', display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--gray-600)' }}>
                      <Phone size={13} /> {parent.phone}
                    </span>
                    <span style={{ fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--gray-500)' }}>
                      <Mail size={13} /> {parent.email}
                    </span>
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', color: 'var(--gray-600)' }}>
                    <MapPin size={14} style={{ color: 'var(--primary-400)', flexShrink: 0 }} />
                    {parent.address}
                  </div>
                </td>
                <td style={{ fontWeight: 500, color: 'var(--gray-800)' }}>
                  {getChildrenNames(parent.children)}
                </td>
                <td>{getDriverName(parent.assignedDriver)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
