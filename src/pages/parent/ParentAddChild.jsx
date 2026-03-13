import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { schools } from '../../data/mockData';
import { Plus, MapPin, GraduationCap, Home, Phone, User, School, CheckCircle, Clock, Calendar } from 'lucide-react';

const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export default function ParentAddChild() {
  const [form, setForm] = useState({
    childName: '',
    school: '',
    pickupAddress: '',
    contactPhone: '',
    grade: '',
    scheduleType: 'same', // 'same' or 'weekly'
    sameTime: '14:00',
    weeklyTimes: { monday: '14:00', tuesday: '14:00', wednesday: '14:00', thursday: '14:00', friday: '14:00' },
  });
  const [submitted, setSubmitted] = useState(false);
  const [children, setChildren] = useState([]);

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleWeekdayChange = (day, value) => {
    setForm(prev => ({
      ...prev,
      weeklyTimes: { ...prev.weeklyTimes, [day.toLowerCase()]: value },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.childName || !form.school || !form.pickupAddress || !form.contactPhone) return;
    const schedule = form.scheduleType === 'same'
      ? { type: 'same', time: form.sameTime }
      : { type: 'weekly', times: { ...form.weeklyTimes } };
    setChildren(prev => [...prev, { ...form, pickupSchedule: schedule, id: Date.now() }]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({
        childName: '', school: '', pickupAddress: '', contactPhone: '', grade: '',
        scheduleType: 'same', sameTime: '14:00',
        weeklyTimes: { monday: '14:00', tuesday: '14:00', wednesday: '14:00', thursday: '14:00', friday: '14:00' },
      });
    }, 2500);
  };

  const inputStyle = {
    width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)',
    border: '1px solid var(--gray-200)', fontSize: '0.88rem',
    background: 'var(--bg-card)', color: 'var(--gray-800)',
    outline: 'none', boxSizing: 'border-box',
  };

  const labelStyle = {
    display: 'flex', alignItems: 'center', gap: '0.4rem',
    fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem',
  };

  return (
    <DashboardLayout role="parent" title="Add Child" subtitle="Register a new child for transport">
      <div className="grid-2">
        {/* Form */}
        <div className="data-card animate-fade-in">
          <div className="data-card-header">
            <div>
              <h3>Child Registration</h3>
              <p className="subtitle">Fill in your child's details and pickup schedule</p>
            </div>
          </div>
          <form onSubmit={handleSubmit} style={{ padding: '0 1.5rem 1.5rem' }}>
            {/* Child Name */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}><User size={14} /> Child Name *</label>
              <input type="text" value={form.childName} onChange={e => handleChange('childName', e.target.value)} placeholder="Enter child's full name" style={inputStyle} required />
            </div>

            {/* School */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}><School size={14} /> School *</label>
              <select value={form.school} onChange={e => handleChange('school', e.target.value)} style={inputStyle} required>
                <option value="">Select a school</option>
                {schools.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
              </select>
            </div>

            {/* Grade */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}><GraduationCap size={14} /> Grade</label>
              <select value={form.grade} onChange={e => handleChange('grade', e.target.value)} style={inputStyle}>
                <option value="">Select grade</option>
                {[...Array(12)].map((_, i) => <option key={i} value={`Grade ${i + 1}`}>Grade {i + 1}</option>)}
              </select>
            </div>

            {/* Pickup Address */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}><Home size={14} /> Pickup Home Address *</label>
              <input type="text" value={form.pickupAddress} onChange={e => handleChange('pickupAddress', e.target.value)} placeholder="Enter home pickup address" style={inputStyle} required />
            </div>

            {/* Contact Phone */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={labelStyle}><Phone size={14} /> Contact Phone Number *</label>
              <input type="tel" value={form.contactPhone} onChange={e => handleChange('contactPhone', e.target.value)} placeholder="+27 XX XXX XXXX" style={inputStyle} required />
            </div>

            {/* Pickup Schedule Section */}
            <div style={{
              padding: '1.25rem', borderRadius: 'var(--radius-lg)',
              background: 'linear-gradient(135deg, var(--primary-50), #eff6ff)',
              border: '1px solid var(--primary-100)', marginBottom: '1.5rem',
            }}>
              <h4 style={{ fontWeight: 700, color: 'var(--gray-900)', marginBottom: '0.3rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Calendar size={16} /> School Pickup Schedule
              </h4>
              <p style={{ fontSize: '0.78rem', color: 'var(--gray-500)', marginBottom: '1rem' }}>
                Choose how the pickup time is scheduled for your child.
              </p>

              {/* Schedule type toggle */}
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                <button
                  type="button"
                  onClick={() => handleChange('scheduleType', 'same')}
                  style={{
                    flex: 1, padding: '0.65rem', borderRadius: 'var(--radius-md)',
                    border: `2px solid ${form.scheduleType === 'same' ? 'var(--primary-500)' : 'var(--gray-200)'}`,
                    background: form.scheduleType === 'same' ? 'var(--primary-50)' : 'var(--bg-card)',
                    color: form.scheduleType === 'same' ? 'var(--primary-700)' : 'var(--gray-600)',
                    fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer', textAlign: 'center',
                    transition: 'all 200ms ease',
                  }}
                >
                  <Clock size={16} style={{ marginBottom: '0.2rem' }} /><br />
                  Same Time Daily
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('scheduleType', 'weekly')}
                  style={{
                    flex: 1, padding: '0.65rem', borderRadius: 'var(--radius-md)',
                    border: `2px solid ${form.scheduleType === 'weekly' ? 'var(--primary-500)' : 'var(--gray-200)'}`,
                    background: form.scheduleType === 'weekly' ? 'var(--primary-50)' : 'var(--bg-card)',
                    color: form.scheduleType === 'weekly' ? 'var(--primary-700)' : 'var(--gray-600)',
                    fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer', textAlign: 'center',
                    transition: 'all 200ms ease',
                  }}
                >
                  <Calendar size={16} style={{ marginBottom: '0.2rem' }} /><br />
                  Weekly Schedule
                </button>
              </div>

              {/* Option 1: Same time */}
              {form.scheduleType === 'same' && (
                <div>
                  <label style={labelStyle}><Clock size={14} /> Pickup Time (Mon–Fri)</label>
                  <input type="time" value={form.sameTime} onChange={e => handleChange('sameTime', e.target.value)} style={inputStyle} />
                </div>
              )}

              {/* Option 2: Weekly */}
              {form.scheduleType === 'weekly' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {weekdays.map(day => (
                    <div key={day} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ width: 90, fontWeight: 600, fontSize: '0.82rem', color: 'var(--gray-700)' }}>{day}</span>
                      <input
                        type="time"
                        value={form.weeklyTimes[day.toLowerCase()]}
                        onChange={e => handleWeekdayChange(day, e.target.value)}
                        style={{ ...inputStyle, flex: 1 }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit */}
            {submitted ? (
              <div style={{
                padding: '0.85rem', borderRadius: 'var(--radius-md)',
                background: 'var(--success-50)', color: 'var(--success-700)',
                fontWeight: 600, display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: '0.4rem',
              }}>
                <CheckCircle size={18} /> Child registered successfully!
              </div>
            ) : (
              <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }}>
                <Plus size={16} /> Register Child
              </button>
            )}
          </form>
        </div>

        {/* Recently Added */}
        <div className="data-card animate-fade-in">
          <div className="data-card-header">
            <div>
              <h3>Recently Added</h3>
              <p className="subtitle">{children.length} children added this session</p>
            </div>
          </div>
          <div style={{ padding: '0 1.5rem 1.5rem' }}>
            {children.length === 0 ? (
              <div style={{ padding: '3rem 1rem', textAlign: 'center', color: 'var(--gray-400)', fontSize: '0.88rem' }}>
                <GraduationCap size={40} style={{ opacity: 0.3, marginBottom: '0.75rem' }} />
                <p>No children registered yet.</p>
                <p style={{ fontSize: '0.78rem', marginTop: '0.3rem' }}>Fill in the form to register your first child.</p>
              </div>
            ) : (
              children.map(child => (
                <div key={child.id} style={{
                  padding: '1rem', borderRadius: 'var(--radius-md)',
                  background: 'var(--success-50)', border: '1px solid var(--success-100)', marginBottom: '0.65rem',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <CheckCircle size={16} style={{ color: 'var(--success-600)' }} />
                    <h4 style={{ fontWeight: 700, color: 'var(--gray-900)' }}>{child.childName}</h4>
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--gray-600)', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                    <span>🏫 {child.school} {child.grade && `• ${child.grade}`}</span>
                    <span>📍 {child.pickupAddress}</span>
                    <span>📞 {child.contactPhone}</span>
                    <span style={{ marginTop: '0.3rem', fontWeight: 600 }}>
                      🕐 Schedule: {child.pickupSchedule.type === 'same'
                        ? `Same daily — ${child.pickupSchedule.time}`
                        : `Weekly — ${Object.entries(child.pickupSchedule.times).map(([d, t]) => `${d.slice(0, 3).toUpperCase()} ${t}`).join(', ')}`
                      }
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
