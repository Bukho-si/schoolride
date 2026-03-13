import DashboardLayout from '../../components/DashboardLayout';
import { students, parents, drivers } from '../../data/mockData';
import { Plus } from 'lucide-react';

export default function AdminStudents() {
  const getParentName = (parentId) => parents.find(p => p.id === parentId)?.name || 'N/A';
  const getDriverName = (driverId) => drivers.find(d => d.id === driverId)?.name || 'N/A';

  return (
    <DashboardLayout role="admin" title="Students" subtitle="All registered students">
      <div className="data-card animate-fade-in">
        <div className="data-card-header">
          <div>
            <h3>All Students</h3>
            <p className="subtitle">{students.length} students enrolled</p>
          </div>
          <div className="data-card-actions">
            <button className="btn btn-primary">
              <Plus size={16} /> Add Student
            </button>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Grade</th>
              <th>School</th>
              <th>Parent</th>
              <th>Driver</th>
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
                      <div className="secondary">ID: {student.id}</div>
                    </div>
                  </div>
                </td>
                <td style={{ fontWeight: 600 }}>{student.grade}</td>
                <td>{student.school}</td>
                <td>{getParentName(student.parentId)}</td>
                <td>{getDriverName(student.driverId)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
