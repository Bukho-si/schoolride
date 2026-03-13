import DashboardLayout from '../../components/DashboardLayout';
import { students, parents } from '../../data/mockData';
import { Plus, MapPin } from 'lucide-react';

export default function AdminKids() {
  const getParentName = (parentId) => parents.find(p => p.id === parentId)?.name || 'N/A';

  return (
    <DashboardLayout role="admin" title="Kids" subtitle="All registered children">
      <div className="data-card animate-fade-in">
        <div className="data-card-header">
          <div>
            <h3>All Kids</h3>
            <p className="subtitle">{students.length} children enrolled</p>
          </div>
          <div className="data-card-actions">
            <button className="btn btn-primary">
              <Plus size={16} /> Add Child
            </button>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Child Name</th>
              <th>Parent Name</th>
              <th>School</th>
              <th>Pickup Address</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>
                  <div className="name-cell">
                    <div className="avatar">{student.avatar}</div>
                    <div className="name-text">
                      <div className="primary">{student.name}</div>
                      <div className="secondary">{student.grade}</div>
                    </div>
                  </div>
                </td>
                <td style={{ fontWeight: 500, color: 'var(--gray-800)' }}>
                  {getParentName(student.parentId)}
                </td>
                <td>{student.school}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gray-600)' }}>
                    <MapPin size={14} style={{ color: 'var(--primary-400)', flexShrink: 0 }} />
                    {student.pickupAddress}
                  </div>
                </td>
                <td style={{ fontWeight: 600 }}>{student.grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
