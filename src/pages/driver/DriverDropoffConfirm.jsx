import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { drivers, routes, students } from '../../data/mockData';
import { MapPin, CheckCircle, School, ShieldCheck, Users, Clock, Navigation, PartyPopper } from 'lucide-react';

const currentDriver = drivers[0];
const currentRoute = routes.find(r => r.driver === currentDriver.id);
const assignedStudents = students.filter(s => s.driverId === currentDriver.id);

// Group students by school
const studentsBySchool = assignedStudents.reduce((acc, s) => {
  if (!acc[s.school]) acc[s.school] = [];
  acc[s.school].push(s);
  return acc;
}, {});

export default function DriverDropoffConfirm() {
  const [arrivedSchools, setArrivedSchools] = useState([]);
  const allArrived = arrivedSchools.length === Object.keys(studentsBySchool).length;

  const handleConfirmArrival = (school) => {
    setArrivedSchools(prev => [...prev, school]);
  };

  return (
    <DashboardLayout role="driver" title="Dropoff Confirmation" subtitle="Confirm arrival at each school">
      {/* Progress banner */}
      <div className="data-card animate-fade-in" style={{ marginBottom: '1.5rem' }}>
        <div style={{
          padding: '1.5rem',
          background: allArrived ? 'linear-gradient(135deg, #ecfdf5, #d1fae5)' : 'linear-gradient(135deg, var(--primary-50), #eff6ff)',
          borderRadius: 'var(--radius-lg)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: 56, height: 56, borderRadius: 'var(--radius-md)',
              background: allArrived ? 'var(--success-100)' : 'var(--primary-100)',
              color: allArrived ? 'var(--success-700)' : 'var(--primary-700)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {allArrived ? <PartyPopper size={28} /> : <School size={28} />}
            </div>
            <div>
              <h3 style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--gray-900)' }}>
                {allArrived
                  ? 'All Dropoffs Complete! 🎉'
                  : `${arrivedSchools.length} of ${Object.keys(studentsBySchool).length} Schools Done`}
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--gray-500)', marginTop: '0.15rem' }}>
                {allArrived
                  ? 'All children have been safely dropped off. Great job!'
                  : 'Confirm your arrival at each destination school.'}
              </p>
            </div>
          </div>

          {/* Progress dots */}
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {Object.keys(studentsBySchool).map((school, i) => (
              <div
                key={i}
                style={{
                  width: 12, height: 12, borderRadius: '50%',
                  background: arrivedSchools.includes(school) ? 'var(--success-500)' : 'var(--gray-300)',
                  transition: 'background 300ms ease',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* School cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {Object.entries(studentsBySchool).map(([school, schoolStudents]) => {
          const arrived = arrivedSchools.includes(school);

          return (
            <div
              key={school}
              className="data-card animate-fade-in"
              style={{
                marginBottom: 0,
                borderColor: arrived ? 'var(--success-200)' : 'var(--gray-100)',
                transition: 'all 300ms ease',
              }}
            >
              <div style={{ padding: '1.5rem' }}>
                {/* School header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <div style={{
                      width: 52, height: 52, borderRadius: 'var(--radius-md)',
                      background: arrived ? 'var(--success-50)' : 'var(--primary-50)',
                      color: arrived ? 'var(--success-600)' : 'var(--primary-600)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.4rem',
                    }}>
                      🏫
                    </div>
                    <div>
                      <h4 style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--gray-900)' }}>{school}</h4>
                      <span style={{ fontSize: '0.82rem', color: 'var(--gray-500)' }}>
                        {schoolStudents.length} {schoolStudents.length === 1 ? 'child' : 'children'} to drop off
                      </span>
                    </div>
                  </div>

                  <span className={`status-badge ${arrived ? 'active' : 'in-progress'}`}>
                    {arrived ? '✓ Arrived' : '● En Route'}
                  </span>
                </div>

                {/* Students at this school */}
                <div style={{
                  display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.65rem',
                  marginBottom: '1.25rem',
                }}>
                  {schoolStudents.map((student) => (
                    <div key={student.id} style={{
                      display: 'flex', alignItems: 'center', gap: '0.65rem',
                      padding: '0.75rem 0.85rem', borderRadius: 'var(--radius-sm)',
                      background: arrived ? 'var(--success-50)' : 'var(--gray-50)',
                      border: `1px solid ${arrived ? 'var(--success-100)' : 'var(--gray-100)'}`,
                    }}>
                      <span style={{ fontSize: '1.3rem' }}>{student.avatar}</span>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--gray-800)' }}>{student.name}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--gray-500)' }}>{student.grade}</div>
                      </div>
                      {arrived && <CheckCircle size={16} style={{ color: 'var(--success-500)', marginLeft: 'auto' }} />}
                    </div>
                  ))}
                </div>

                {/* Route info */}
                <div style={{
                  display: 'flex', gap: '1.5rem', padding: '0.75rem 0',
                  borderTop: '1px solid var(--gray-100)',
                  fontSize: '0.78rem', color: 'var(--gray-500)', marginBottom: '1rem',
                }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Navigation size={13} /> {currentRoute?.distance}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Clock size={13} /> ETA: {arrived ? 'Arrived' : '~07:05'}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Users size={13} /> {schoolStudents.length} students
                  </span>
                </div>

                {/* Action */}
                {!arrived ? (
                  <button
                    className="btn btn-primary"
                    style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }}
                    onClick={() => handleConfirmArrival(school)}
                  >
                    <MapPin size={16} /> Confirm Arrival at {school}
                  </button>
                ) : (
                  <div style={{
                    textAlign: 'center', padding: '0.75rem',
                    borderRadius: 'var(--radius-sm)', background: 'var(--success-50)',
                    color: 'var(--success-700)', fontWeight: 600, fontSize: '0.88rem',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem',
                  }}>
                    <ShieldCheck size={18} /> All Children Dropped Off Safely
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
