import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { schools } from '../../data/mockData';
import { Plus, MapPin, Phone, School, CheckCircle } from 'lucide-react';

export default function ParentAddSchool() {
  const [form, setForm] = useState({ name: '', address: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);
  const [addedSchools, setAddedSchools] = useState([]);

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.address) return;
    setAddedSchools(prev => [...prev, { ...form, id: Date.now() }]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', address: '', phone: '' });
    }, 2500);
  };

  return (
    <DashboardLayout role="parent" title="Add School" subtitle="Add a school your child attends">
      <div className="grid-2">
        {/* Form */}
        <div className="data-card animate-fade-in">
          <div className="data-card-header">
            <div>
              <h3>School Registration</h3>
              <p className="subtitle">Add a new school to your profile</p>
            </div>
          </div>
          <form onSubmit={handleSubmit} style={{ padding: '0 1.5rem 1.5rem' }}>
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem' }}>
                <School size={14} /> School Name *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Enter school name"
                style={{
                  width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--gray-200)', fontSize: '0.88rem',
                  background: 'var(--bg-card)', color: 'var(--gray-800)',
                  outline: 'none', boxSizing: 'border-box',
                }}
                required
              />
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem' }}>
                <MapPin size={14} /> School Address *
              </label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => handleChange('address', e.target.value)}
                placeholder="Enter school address"
                style={{
                  width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--gray-200)', fontSize: '0.88rem',
                  background: 'var(--bg-card)', color: 'var(--gray-800)',
                  outline: 'none', boxSizing: 'border-box',
                }}
                required
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem' }}>
                <Phone size={14} /> School Phone
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                placeholder="+27 XX XXX XXXX"
                style={{
                  width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--gray-200)', fontSize: '0.88rem',
                  background: 'var(--bg-card)', color: 'var(--gray-800)',
                  outline: 'none', boxSizing: 'border-box',
                }}
              />
            </div>

            {submitted ? (
              <div style={{
                padding: '0.85rem', borderRadius: 'var(--radius-md)',
                background: 'var(--success-50)', color: 'var(--success-700)',
                fontWeight: 600, display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: '0.4rem',
              }}>
                <CheckCircle size={18} /> School added successfully!
              </div>
            ) : (
              <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }}>
                <Plus size={16} /> Add School
              </button>
            )}
          </form>
        </div>

        {/* Registered Schools */}
        <div className="data-card animate-fade-in">
          <div className="data-card-header">
            <div>
              <h3>Registered Schools</h3>
              <p className="subtitle">{schools.length + addedSchools.length} schools available</p>
            </div>
          </div>
          <div style={{ padding: '0 1.5rem 1.5rem' }}>
            {[...addedSchools.map(s => ({ ...s, isNew: true })), ...schools].map(school => (
              <div key={school.id} style={{
                display: 'flex', alignItems: 'center', gap: '0.85rem',
                padding: '0.85rem', borderRadius: 'var(--radius-md)',
                background: school.isNew ? 'var(--success-50)' : 'var(--gray-50)',
                border: `1px solid ${school.isNew ? 'var(--success-100)' : 'var(--gray-100)'}`,
                marginBottom: '0.5rem',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 'var(--radius-sm)',
                  background: school.isNew ? 'var(--success-100)' : 'var(--primary-50)',
                  color: school.isNew ? 'var(--success-600)' : 'var(--primary-600)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.1rem', flexShrink: 0,
                }}>
                  🏫
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--gray-800)' }}>
                    {school.name}
                    {school.isNew && <span style={{ marginLeft: '0.5rem', fontSize: '0.68rem', padding: '0.1rem 0.5rem', borderRadius: 'var(--radius-full)', background: 'var(--success-100)', color: 'var(--success-700)' }}>NEW</span>}
                  </h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>{school.address}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
