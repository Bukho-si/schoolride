import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/DashboardLayout';
import { drivers, students } from '../../data/mockData';
import { CheckCircle, UserCheck, MapPin, ArrowRight, ShieldCheck, Clock } from 'lucide-react';

const currentDriver = drivers[0];
const assignedStudents = students.filter(s => s.driverId === currentDriver.id);

export default function DriverPickupConfirm() {
  const navigate = useNavigate();
  const [confirmed, setConfirmed] = useState([]);
  const [allConfirmed, setAllConfirmed] = useState(false);

  const handleConfirm = (studentId) => {
    setConfirmed(prev => [...prev, studentId]);
  };

  const handleConfirmAll = () => {
    setConfirmed(assignedStudents.map(s => s.id));
    setAllConfirmed(true);
  };

  const isConfirmed = (id) => confirmed.includes(id);
  const allDone = confirmed.length === assignedStudents.length;

  return (
    <DashboardLayout role="driver" title="Pickup Confirmation" subtitle="Confirm each child has boarded safely">
      {/* Status banner */}
      <div className="data-card animate-fade-in" style={{ marginBottom: '1.5rem' }}>
        <div style={{
          padding: '1.5rem',
          background: allDone ? 'linear-gradient(135deg, var(--success-50), #ecfdf5)' : 'linear-gradient(135deg, var(--accent-50), #fffbeb)',
          borderRadius: 'var(--radius-lg)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: 56, height: 56, borderRadius: 'var(--radius-md)',
              background: allDone ? 'var(--success-100)' : 'var(--accent-100)',
              color: allDone ? 'var(--success-700)' : 'var(--accent-700)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {allDone ? <ShieldCheck size={28} /> : <UserCheck size={28} />}
            </div>
            <div>
              <h3 style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--gray-900)' }}>
                {allDone ? 'All Pickups Confirmed!' : `${confirmed.length} of ${assignedStudents.length} Confirmed`}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)', marginTop: '0.15rem' }}>
                {allDone
                  ? 'All children are safely aboard. You may proceed to dropoff.'
                  : 'Confirm each child has boarded your vehicle safely.'}
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {!allDone && (
              <button className="btn btn-primary" onClick={handleConfirmAll}>
                Confirm All <CheckCircle size={16} />
              </button>
            )}
            {allDone && (
              <button className="btn btn-primary" onClick={() => navigate('/driver/dropoff-confirm')}>
                Proceed to Dropoff <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Children cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
        {assignedStudents.map((student) => {
          const done = isConfirmed(student.id);
          return (
            <div
              key={student.id}
              className="data-card animate-fade-in"
              style={{
                marginBottom: 0,
                borderColor: done ? 'var(--success-200)' : 'var(--gray-100)',
                transition: 'all 300ms ease',
              }}
            >
              <div style={{ padding: '1.5rem' }}>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{
                      fontSize: '2rem',
                      width: 52, height: 52, borderRadius: 'var(--radius-md)',
                      background: done ? 'var(--success-50)' : 'var(--gray-50)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {student.avatar}
                    </span>
                    <div>
                      <h4 style={{ fontWeight: 700, color: 'var(--gray-900)', fontSize: '1rem' }}>{student.name}</h4>
                      <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>{student.grade} • {student.school}</span>
                    </div>
                  </div>
                  <span className={`status-badge ${done ? 'active' : 'scheduled'}`}>
                    {done ? '✓ Confirmed' : '● Pending'}
                  </span>
                </div>

                {/* Pickup address */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.4rem',
                  padding: '0.65rem 0.85rem', borderRadius: 'var(--radius-sm)',
                  background: 'var(--gray-50)', border: '1px solid var(--gray-100)',
                  fontSize: '0.82rem', color: 'var(--gray-600)', marginBottom: '1rem',
                }}>
                  <MapPin size={15} style={{ color: 'var(--primary-500)', flexShrink: 0 }} />
                  {student.pickupAddress}
                </div>

                {/* Time */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.35rem',
                  fontSize: '0.78rem', color: 'var(--gray-400)',
                  marginBottom: '1rem',
                }}>
                  <Clock size={13} />
                  {done ? 'Confirmed at 06:38' : 'Awaiting confirmation'}
                </div>

                {/* Action button */}
                {!done ? (
                  <button
                    className="btn btn-primary"
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={() => handleConfirm(student.id)}
                  >
                    <CheckCircle size={16} /> Confirm Pickup
                  </button>
                ) : (
                  <div style={{
                    textAlign: 'center', padding: '0.7rem',
                    borderRadius: 'var(--radius-sm)', background: 'var(--success-50)',
                    color: 'var(--success-700)', fontWeight: 600, fontSize: '0.85rem',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem',
                  }}>
                    <ShieldCheck size={18} /> Safely Aboard
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
