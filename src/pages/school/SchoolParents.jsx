import DashboardLayout from '../../components/DashboardLayout';
import { schools, students, parents } from '../../data/mockData';
import { Users, Phone, Mail, MapPin, Baby } from 'lucide-react';

const currentSchool = schools[0];
const schoolStudents = students.filter(s => s.schoolId === currentSchool.id);
const schoolParentIds = [...new Set(schoolStudents.map(s => s.parentId))];
const schoolParents = parents.filter(p => schoolParentIds.includes(p.id));

export default function SchoolParents() {
  return (
    <DashboardLayout role="school" title="Registered Parents" subtitle={`${schoolParents.length} parents at ${currentSchool.name}`}>
      <div className="data-card animate-fade-in">
        <table className="data-table">
          <thead>
            <tr>
              <th>Parent</th>
              <th>Contact</th>
              <th>Address</th>
              <th>Children</th>
            </tr>
          </thead>
          <tbody>
            {schoolParents.map(p => {
              const pChildren = schoolStudents.filter(s => s.parentId === p.id);
              return (
                <tr key={p.id}>
                  <td>
                    <div className="name-cell">
                      <div className="avatar">{p.avatar}</div>
                      <div className="name-text">
                        <div className="primary">{p.name}</div>
                        <div className="secondary">{p.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.82rem', color: 'var(--gray-600)' }}>
                      <Phone size={13} /> {p.phone}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.82rem', color: 'var(--gray-600)' }}>
                      <MapPin size={13} style={{ flexShrink: 0 }} /> {p.address}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                      {pChildren.map(c => (
                        <span key={c.id} style={{
                          padding: '0.15rem 0.5rem', borderRadius: 'var(--radius-full)',
                          background: 'var(--primary-50)', color: 'var(--primary-700)',
                          fontSize: '0.72rem', fontWeight: 600,
                        }}>
                          {c.avatar} {c.name} ({c.grade})
                        </span>
                      ))}
                    </div>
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
