import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { drivers, students, getTodayPickupTime } from '../../data/mockData';
import { Clock, CheckCircle, AlertTriangle, User, MessageSquare, Save } from 'lucide-react';

const currentDriver = drivers[0];
const assignedStudents = students.filter(s => s.driverId === currentDriver.id);

const reasons = [
  'Child informed driver',
  'Teacher informed delay',
  'Parent forgot to update',
  'School schedule change',
  'Sports practice',
  'Detention',
  'Other',
];

export default function DriverUpdatePickup() {
  const [selectedStudent, setSelectedStudent] = useState('');
  const [newTime, setNewTime] = useState('');
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [updates, setUpdates] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedStudent || !newTime || !reason) return;
    const student = assignedStudents.find(s => s.id === selectedStudent);
    setUpdates(prev => [{
      id: Date.now(),
      studentName: student.name,
      studentAvatar: student.avatar,
      newTime,
      reason,
      timestamp: new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' }),
    }, ...prev]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSelectedStudent('');
      setNewTime('');
      setReason('');
    }, 2500);
  };

  const inputStyle = {
    width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)',
    border: '1px solid var(--gray-200)', fontSize: '0.88rem',
    background: 'var(--bg-card)', color: 'var(--gray-800)',
    outline: 'none', boxSizing: 'border-box',
  };

  return (
    <DashboardLayout role="driver" title="Update Pickup Time" subtitle="Override a child's scheduled pickup for today">
      <div className="grid-2">
        {/* Form */}
        <div className="data-card animate-fade-in">
          <div className="data-card-header">
            <div>
              <h3>Schedule Override</h3>
              <p className="subtitle">Create a daily pickup time override</p>
            </div>
          </div>
          <form onSubmit={handleSubmit} style={{ padding: '0 1.5rem 1.5rem' }}>
            {/* Info banner */}
            <div style={{
              padding: '0.85rem 1rem', borderRadius: 'var(--radius-md)',
              background: 'var(--accent-50)', border: '1px solid var(--accent-200)',
              marginBottom: '1.25rem', display: 'flex', alignItems: 'flex-start', gap: '0.6rem',
            }}>
              <AlertTriangle size={18} style={{ color: 'var(--accent-600)', marginTop: '0.1rem', flexShrink: 0 }} />
              <div style={{ fontSize: '0.78rem', color: 'var(--accent-700)' }}>
                <strong>Daily Override:</strong> This will change the pickup time for today only.
                The child's regular schedule will resume tomorrow.
              </div>
            </div>

            {/* Select Student */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem' }}>
                <User size={14} /> Select Child *
              </label>
              <select value={selectedStudent} onChange={e => setSelectedStudent(e.target.value)} style={inputStyle} required>
                <option value="">Choose a child</option>
                {assignedStudents.map(s => {
                  const tp = getTodayPickupTime(s);
                  return (
                    <option key={s.id} value={s.id}>
                      {s.avatar} {s.name} — Current: {tp.time} ({tp.source})
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Current schedule preview */}
            {selectedStudent && (() => {
              const student = assignedStudents.find(s => s.id === selectedStudent);
              const tp = getTodayPickupTime(student);
              return (
                <div style={{
                  padding: '0.85rem', borderRadius: 'var(--radius-md)',
                  background: tp.source === 'override' ? 'var(--accent-50)' : 'var(--primary-50)',
                  border: `1px solid ${tp.source === 'override' ? 'var(--accent-100)' : 'var(--primary-100)'}`,
                  marginBottom: '1.25rem', fontSize: '0.82rem',
                }}>
                  <div style={{ fontWeight: 600, color: 'var(--gray-800)', marginBottom: '0.3rem' }}>
                    Today's Pickup: {tp.time}
                  </div>
                  <div style={{ color: 'var(--gray-500)' }}>
                    Source: {tp.source === 'override' ? `⚠️ Override — ${tp.reason} (by ${tp.updatedBy})` : tp.source === 'weekly' ? '📅 Weekly schedule' : '🕐 Same time daily'}
                  </div>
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
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem' }}>
                <MessageSquare size={14} /> Reason for Update *
              </label>
              <select value={reason} onChange={e => setReason(e.target.value)} style={inputStyle} required>
                <option value="">Select a reason</option>
                {reasons.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>

            {submitted ? (
              <div style={{
                padding: '0.85rem', borderRadius: 'var(--radius-md)',
                background: 'var(--success-50)', color: 'var(--success-700)',
                fontWeight: 600, display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: '0.4rem',
              }}>
                <CheckCircle size={18} /> Pickup time updated successfully!
              </div>
            ) : (
              <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }}>
                <Save size={16} /> Update Pickup Time
              </button>
            )}
          </form>
        </div>

        {/* Today's Schedule + Recent updates */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Today's Schedule */}
          <div className="data-card animate-fade-in">
            <div className="data-card-header">
              <div>
                <h3>Today's Pickup Schedule</h3>
                <p className="subtitle">{assignedStudents.length} children</p>
              </div>
            </div>
            <div style={{ padding: '0 1.5rem 1.5rem' }}>
              {assignedStudents.map(s => {
                const tp = getTodayPickupTime(s);
                return (
                  <div key={s.id} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '0.65rem 0',
                    borderBottom: '1px solid var(--gray-100)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <span style={{ fontSize: '1.3rem' }}>{s.avatar}</span>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--gray-800)' }}>{s.name}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--gray-400)' }}>{s.school}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--gray-900)', fontFamily: 'monospace' }}>{tp.time}</div>
                      {tp.source === 'override' && (
                        <span style={{ fontSize: '0.65rem', padding: '0.1rem 0.45rem', borderRadius: 'var(--radius-full)', background: 'var(--accent-100)', color: 'var(--accent-700)', fontWeight: 600 }}>
                          OVERRIDE
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Updates */}
          {updates.length > 0 && (
            <div className="data-card animate-fade-in">
              <div className="data-card-header">
                <div>
                  <h3>Recent Updates</h3>
                  <p className="subtitle">{updates.length} changes today</p>
                </div>
              </div>
              <div className="activity-feed" style={{ padding: '0 1.5rem 1rem' }}>
                {updates.map(u => (
                  <div className="activity-item" key={u.id}>
                    <div className="activity-icon pickup">✏️</div>
                    <div className="activity-info">
                      <h4>{u.studentName}'s pickup changed to {u.newTime}</h4>
                      <p>{u.reason}</p>
                      <div className="time">{u.timestamp}</div>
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
