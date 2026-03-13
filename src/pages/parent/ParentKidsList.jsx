import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { parents, students, getTodayPickupTime } from '../../data/mockData';
import { MapPin, GraduationCap, School, Phone, Clock, Calendar } from 'lucide-react';

const currentParent = parents[0];

export default function ParentKidsList() {
  const [myChildren] = useState(
    students.filter(s => s.parentId === currentParent.id)
  );

  const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date().getDay()];

  return (
    <DashboardLayout role="parent" title="Kids List" subtitle={`${myChildren.length} children enrolled`}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '1.25rem' }}>
        {myChildren.map((child) => {
          const tp = getTodayPickupTime(child);
          return (
            <div key={child.id} className="data-card animate-fade-in" style={{ marginBottom: 0 }}>
              <div style={{ padding: '1.5rem' }}>
                {/* Avatar & Name */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
                  <div style={{
                    width: 64, height: 64, borderRadius: 'var(--radius-lg)',
                    background: 'var(--primary-50)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', fontSize: '2.2rem',
                  }}>
                    {child.avatar}
                  </div>
                  <div>
                    <h3 style={{ fontWeight: 700, fontSize: '1.15rem', color: 'var(--gray-900)' }}>{child.name}</h3>
                    <span style={{ fontSize: '0.82rem', color: 'var(--gray-500)' }}>{child.grade}</span>
                    <div style={{ marginTop: '0.2rem' }}>
                      <span className="status-badge active">Enrolled</span>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="child-details">
                  <div className="child-detail-item">
                    <div className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <School size={13} /> School
                    </div>
                    <div className="value">{child.school}</div>
                  </div>
                  <div className="child-detail-item">
                    <div className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <GraduationCap size={13} /> Grade
                    </div>
                    <div className="value">{child.grade}</div>
                  </div>
                  <div className="child-detail-item" style={{ gridColumn: '1 / -1' }}>
                    <div className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <MapPin size={13} /> Pickup Address
                    </div>
                    <div className="value">{child.pickupAddress}</div>
                  </div>
                </div>

                {/* Today's Pickup Time */}
                <div style={{
                  marginTop: '1rem', padding: '0.85rem', borderRadius: 'var(--radius-md)',
                  background: tp.source === 'override' ? '#fef3c7' : 'var(--primary-50)',
                  border: `1px solid ${tp.source === 'override' ? '#fde68a' : 'var(--primary-100)'}`,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--gray-700)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Clock size={13} /> Today's Pickup ({dayName})
                    </span>
                    <span style={{ fontFamily: 'monospace', fontWeight: 800, fontSize: '1.1rem', color: 'var(--gray-900)' }}>
                      {tp.time}
                    </span>
                  </div>
                  {tp.source === 'override' && (
                    <div style={{ fontSize: '0.72rem', color: '#92400e' }}>
                      ⚠️ Override: {tp.reason} (by {tp.updatedBy})
                    </div>
                  )}
                </div>

                {/* Weekly schedule mini-view */}
                {child.pickupSchedule?.type === 'weekly' && (
                  <div style={{ marginTop: '0.75rem' }}>
                    <div style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--gray-500)', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Calendar size={11} /> Weekly Schedule
                    </div>
                    <div style={{ display: 'flex', gap: '0.3rem' }}>
                      {Object.entries(child.pickupSchedule.times).map(([day, time]) => (
                        <span key={day} style={{
                          padding: '0.2rem 0.45rem', borderRadius: 'var(--radius-sm)',
                          background: day === dayName.toLowerCase() ? 'var(--primary-100)' : 'var(--gray-100)',
                          color: day === dayName.toLowerCase() ? 'var(--primary-700)' : 'var(--gray-500)',
                          fontSize: '0.65rem', fontWeight: 600, textAlign: 'center',
                        }}>
                          {day.slice(0, 3).toUpperCase()}<br />{time}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Parent info */}
                <div style={{
                  marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--gray-100)',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--gray-500)' }}>
                    <span>{currentParent.avatar}</span>
                    <span>Parent: <strong style={{ color: 'var(--gray-700)' }}>{currentParent.name}</strong></span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.78rem', color: 'var(--gray-400)' }}>
                    <Phone size={12} /> {currentParent.phone}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}
