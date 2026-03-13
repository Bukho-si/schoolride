import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { parents, students, getTodayPickupTime } from '../../data/mockData';
import { Clock, CheckCircle, AlertTriangle, Baby, MessageSquare, Save, Calendar, Edit3, Trash2 } from 'lucide-react';

const currentParent = parents[0];
const myChildren = students.filter(s => s.parentId === currentParent.id);

const extracurricularReasons = [
  'Soccer practice',
  'Swimming lessons',
  'Music class',
  'Drama rehearsal',
  'Debate club',
  'Art class extended',
  'Science club',
  'Detention',
  'Teacher meeting',
  'School event',
  'Other',
];

export default function ParentUpdatePickup() {
  const [selectedChild, setSelectedChild] = useState('');
  const [newTime, setNewTime] = useState('');
  const [reason, setReason] = useState('');
  const [customReason, setCustomReason] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [overrides, setOverrides] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedChild || !newTime || (!reason && !customReason)) return;
    const child = myChildren.find(c => c.id === selectedChild);
    const today = new Date().toISOString().split('T')[0];
    setOverrides(prev => [{
      id: Date.now(),
      childName: child.name,
      childAvatar: child.avatar,
      date: today,
      previousTime: getTodayPickupTime(child).time,
      newTime,
      reason: reason === 'Other' ? customReason : reason,
      updatedBy: 'parent',
    }, ...prev]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSelectedChild('');
      setNewTime('');
      setReason('');
      setCustomReason('');
    }, 2500);
  };

  const inputStyle = {
    width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)',
    border: '1px solid var(--gray-200)', fontSize: '0.88rem',
    background: 'var(--bg-card)', color: 'var(--gray-800)',
    outline: 'none', boxSizing: 'border-box',
  };

  return (
    <DashboardLayout role="parent" title="Update Today's Pickup" subtitle="Change pickup time for extracurricular activities">
      <div className="grid-2">
        {/* Form */}
        <div className="data-card animate-fade-in">
          <div className="data-card-header">
            <div>
              <h3>Update Pickup Time</h3>
              <p className="subtitle">Set a one-day schedule override</p>
            </div>
          </div>
          <form onSubmit={handleSubmit} style={{ padding: '0 1.5rem 1.5rem' }}>
            {/* Info banner */}
            <div style={{
              padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, var(--primary-50), #eff6ff)',
              border: '1px solid var(--primary-100)',
              marginBottom: '1.25rem', display: 'flex', alignItems: 'flex-start', gap: '0.6rem',
            }}>
              <Edit3 size={18} style={{ color: 'var(--primary-600)', marginTop: '0.1rem', flexShrink: 0 }} />
              <div style={{ fontSize: '0.78rem', color: 'var(--primary-700)' }}>
                <strong>Daily Override:</strong> This is for when your child has sports, extracurricular activities,
                detention, or any schedule change. The driver will be notified automatically.
              </div>
            </div>

            {/* Select Child */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem' }}>
                <Baby size={14} /> Select Child *
              </label>
              <select value={selectedChild} onChange={e => setSelectedChild(e.target.value)} style={inputStyle} required>
                <option value="">Choose your child</option>
                {myChildren.map(c => {
                  const tp = getTodayPickupTime(c);
                  return <option key={c.id} value={c.id}>{c.avatar} {c.name} — Scheduled: {tp.time}</option>;
                })}
              </select>
            </div>

            {/* Current schedule info */}
            {selectedChild && (() => {
              const child = myChildren.find(c => c.id === selectedChild);
              const tp = getTodayPickupTime(child);
              const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][new Date().getDay()];
              return (
                <div style={{
                  padding: '1rem', borderRadius: 'var(--radius-md)',
                  background: 'var(--gray-50)', border: '1px solid var(--gray-100)',
                  marginBottom: '1.25rem',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.65rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>{child.avatar}</span>
                    <div>
                      <h4 style={{ fontWeight: 700, color: 'var(--gray-900)' }}>{child.name}</h4>
                      <span style={{ fontSize: '0.78rem', color: 'var(--gray-500)' }}>{child.school} • {child.grade}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem' }}>
                    <div>
                      <span style={{ color: 'var(--gray-500)' }}>Today ({dayName}):</span>{' '}
                      <strong style={{ color: 'var(--gray-800)' }}>{tp.time}</strong>
                    </div>
                    <span className={`status-badge ${tp.source === 'override' ? 'scheduled' : 'active'}`} style={{ fontSize: '0.68rem' }}>
                      {tp.source === 'override' ? '⚠️ Already overridden' : '✓ Scheduled'}
                    </span>
                  </div>
                  {/* Weekly schedule mini-view */}
                  {child.pickupSchedule?.type === 'weekly' && (
                    <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                      {Object.entries(child.pickupSchedule.times).map(([day, time]) => (
                        <span key={day} style={{
                          padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)',
                          background: day === dayName.toLowerCase() ? 'var(--primary-100)' : 'var(--gray-100)',
                          color: day === dayName.toLowerCase() ? 'var(--primary-700)' : 'var(--gray-500)',
                          fontSize: '0.68rem', fontWeight: 600,
                        }}>
                          {day.slice(0, 3).toUpperCase()} {time}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* New Time */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem' }}>
                <Clock size={14} /> New Pickup Time *
              </label>
              <input type="time" value={newTime} onChange={e => setNewTime(e.target.value)} style={inputStyle} required />
            </div>

            {/* Reason */}
            <div style={{ marginBottom: reason === 'Other' ? '0.5rem' : '1.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem' }}>
                <MessageSquare size={14} /> Reason for Change *
              </label>
              <select value={reason} onChange={e => setReason(e.target.value)} style={inputStyle} required>
                <option value="">Select a reason</option>
                {extracurricularReasons.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            {reason === 'Other' && (
              <div style={{ marginBottom: '1.5rem' }}>
                <input
                  type="text" value={customReason} onChange={e => setCustomReason(e.target.value)}
                  placeholder="Please describe the reason..."
                  style={inputStyle} required
                />
              </div>
            )}

            {submitted ? (
              <div style={{
                padding: '0.85rem', borderRadius: 'var(--radius-md)',
                background: 'var(--success-50)', color: 'var(--success-700)',
                fontWeight: 600, display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: '0.4rem',
              }}>
                <CheckCircle size={18} /> Pickup time updated! Driver has been notified.
              </div>
            ) : (
              <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }}>
                <Save size={16} /> Update Today's Pickup
              </button>
            )}
          </form>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Today's schedule */}
          <div className="data-card animate-fade-in">
            <div className="data-card-header">
              <div>
                <h3>Today's Schedule</h3>
                <p className="subtitle">{myChildren.length} children</p>
              </div>
            </div>
            <div style={{ padding: '0 1.5rem 1.5rem' }}>
              {myChildren.map(c => {
                const tp = getTodayPickupTime(c);
                const sessionOverride = overrides.find(o => o.childName === c.name);
                const displayTime = sessionOverride ? sessionOverride.newTime : tp.time;
                const isOverridden = tp.source === 'override' || sessionOverride;
                return (
                  <div key={c.id} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '0.85rem', borderRadius: 'var(--radius-md)',
                    background: isOverridden ? 'var(--accent-50)' : 'var(--gray-50)',
                    border: `1px solid ${isOverridden ? 'var(--accent-100)' : 'var(--gray-100)'}`,
                    marginBottom: '0.5rem',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <span style={{ fontSize: '1.4rem' }}>{c.avatar}</span>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--gray-800)' }}>{c.name}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--gray-500)' }}>{c.school}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--gray-900)', fontFamily: 'monospace' }}>{displayTime}</div>
                      {isOverridden && (
                        <span style={{ fontSize: '0.65rem', padding: '0.1rem 0.45rem', borderRadius: 'var(--radius-full)', background: 'var(--accent-100)', color: 'var(--accent-700)', fontWeight: 600 }}>
                          {sessionOverride ? sessionOverride.reason : tp.reason}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Session overrides */}
          {overrides.length > 0 && (
            <div className="data-card animate-fade-in">
              <div className="data-card-header">
                <div>
                  <h3>Today's Overrides</h3>
                  <p className="subtitle">{overrides.length} changes made</p>
                </div>
              </div>
              <div className="activity-feed" style={{ padding: '0 1.5rem 1rem' }}>
                {overrides.map(o => (
                  <div className="activity-item" key={o.id}>
                    <div className="activity-icon pickup">📝</div>
                    <div className="activity-info">
                      <h4>{o.childAvatar} {o.childName}: {o.previousTime} → {o.newTime}</h4>
                      <p>{o.reason}</p>
                      <div className="time">Updated just now</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
