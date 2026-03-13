import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/DashboardLayout';
import { drivers, students, parents } from '../../data/mockData';
import { MapPin, CheckCircle, Clock, Phone, ArrowRight, UserCheck } from 'lucide-react';

const currentDriver = drivers[0];
const assignedStudents = students.filter(s => s.driverId === currentDriver.id);

export default function DriverPickupList() {
  const navigate = useNavigate();
  const [pickupStatus, setPickupStatus] = useState(
    Object.fromEntries(assignedStudents.map(s => [s.id, 'waiting']))
  );

  const handleConfirmPickup = (studentId) => {
    setPickupStatus(prev => ({ ...prev, [studentId]: 'picked-up' }));
  };

  const pickedUpCount = Object.values(pickupStatus).filter(s => s === 'picked-up').length;
  const waitingCount = Object.values(pickupStatus).filter(s => s === 'waiting').length;

  const getParent = (parentId) => parents.find(p => p.id === parentId);

  return (
    <DashboardLayout role="driver" title="Kids Pickup List" subtitle={`${assignedStudents.length} children on your route`}>
      {/* Summary bar */}
      <div className="stats-grid" style={{ marginBottom: '1.5rem' }}>
        <div className="stat-card">
          <div className="stat-card-icon blue"><UserCheck /></div>
          <div className="stat-card-info">
            <h3>Total Children</h3>
            <div className="value">{assignedStudents.length}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon amber"><Clock /></div>
          <div className="stat-card-info">
            <h3>Waiting</h3>
            <div className="value">{waitingCount}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon green"><CheckCircle /></div>
          <div className="stat-card-info">
            <h3>Picked Up</h3>
            <div className="value">{pickedUpCount}</div>
          </div>
        </div>
      </div>

      {/* Pickup List */}
      <div className="data-card animate-fade-in">
        <div className="data-card-header">
          <div>
            <h3>Pickup List</h3>
            <p className="subtitle">{waitingCount} children waiting for pickup</p>
          </div>
          {pickedUpCount === assignedStudents.length && (
            <button
              className="btn btn-primary"
              onClick={() => navigate('/driver/dropoff-confirm')}
            >
              Proceed to Dropoff <ArrowRight size={16} />
            </button>
          )}
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Child Name</th>
              <th>Pickup Address</th>
              <th>Parent Contact</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {assignedStudents.map((student) => {
              const parent = getParent(student.parentId);
              const status = pickupStatus[student.id];
              const isPickedUp = status === 'picked-up';

              return (
                <tr key={student.id} style={{ opacity: isPickedUp ? 0.7 : 1 }}>
                  <td>
                    <div className="name-cell">
                      <div className="avatar">{student.avatar}</div>
                      <div className="name-text">
                        <div className="primary">{student.name}</div>
                        <div className="secondary">{student.school} • {student.grade}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--gray-600)' }}>
                      <MapPin size={14} style={{ color: 'var(--primary-400)', flexShrink: 0 }} />
                      {student.pickupAddress}
                    </div>
                  </td>
                  <td>
                    {parent && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                        <span style={{ fontWeight: 500, fontSize: '0.85rem', color: 'var(--gray-800)' }}>{parent.name}</span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Phone size={12} /> {parent.phone}
                        </span>
                      </div>
                    )}
                  </td>
                  <td>
                    <span className={`status-badge ${isPickedUp ? 'active' : 'scheduled'}`}>
                      {isPickedUp ? '✓ Picked Up' : '● Waiting'}
                    </span>
                  </td>
                  <td>
                    {!isPickedUp ? (
                      <button
                        className="btn btn-primary"
                        style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }}
                        onClick={() => handleConfirmPickup(student.id)}
                      >
                        <CheckCircle size={14} /> Confirm Pickup
                      </button>
                    ) : (
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                        color: 'var(--success-600)', fontWeight: 600, fontSize: '0.82rem',
                      }}>
                        <CheckCircle size={16} /> Done
                      </span>
                    )}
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
