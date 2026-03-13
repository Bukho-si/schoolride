import { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { parents } from '../../data/mockData';
import { User, Phone, Mail, MapPin, Save, CheckCircle, Edit3 } from 'lucide-react';

const currentParent = parents[0];

export default function ParentContact() {
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [contact, setContact] = useState({
    name: currentParent.name,
    phone: currentParent.phone,
    email: currentParent.email,
    address: currentParent.address,
  });

  const handleChange = (field, value) => {
    setContact(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 2500);
  };

  const fieldStyle = (isEditing) => ({
    width: '100%', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)',
    border: `1px solid ${isEditing ? 'var(--primary-300)' : 'var(--gray-200)'}`,
    fontSize: '0.88rem', background: isEditing ? 'var(--bg-card)' : 'var(--gray-50)',
    color: 'var(--gray-800)', outline: 'none', boxSizing: 'border-box',
    transition: 'all 200ms ease',
  });

  return (
    <DashboardLayout role="parent" title="Contact Details" subtitle="Your personal information and contact details">
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        {/* Success toast */}
        {saved && (
          <div className="animate-fade-in" style={{
            padding: '1rem 1.25rem', marginBottom: '1.25rem',
            borderRadius: 'var(--radius-md)', background: 'var(--success-50)',
            border: '1px solid var(--success-200)', color: 'var(--success-700)',
            fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem',
          }}>
            <CheckCircle size={18} /> Contact details saved successfully!
          </div>
        )}

        <div className="data-card animate-fade-in">
          <div className="data-card-header">
            <div>
              <h3>Personal Information</h3>
              <p className="subtitle">Manage your contact details</p>
            </div>
            <button
              className="btn btn-primary"
              style={!editing ? {} : { background: 'transparent', color: 'var(--primary-600)', border: '1px solid var(--primary-200)' }}
              onClick={() => editing ? handleSave() : setEditing(true)}
            >
              {editing ? <><Save size={16} /> Save Changes</> : <><Edit3 size={16} /> Edit</>}
            </button>
          </div>

          <div style={{ padding: '0 1.5rem 1.5rem' }}>
            {/* Avatar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{
                width: 72, height: 72, borderRadius: 'var(--radius-lg)',
                background: 'var(--primary-50)', display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem',
              }}>
                {currentParent.avatar}
              </div>
              <div>
                <h3 style={{ fontWeight: 700, fontSize: '1.15rem', color: 'var(--gray-900)' }}>{contact.name}</h3>
                <span style={{ fontSize: '0.82rem', color: 'var(--gray-500)' }}>Parent Account</span>
              </div>
            </div>

            {/* Fields */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem' }}>
                  <User size={14} /> Full Name
                </label>
                <input
                  type="text" value={contact.name} disabled={!editing}
                  onChange={(e) => handleChange('name', e.target.value)}
                  style={fieldStyle(editing)}
                />
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem' }}>
                  <Phone size={14} /> Phone Number
                </label>
                <input
                  type="tel" value={contact.phone} disabled={!editing}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  style={fieldStyle(editing)}
                />
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem' }}>
                  <Mail size={14} /> Email
                </label>
                <input
                  type="email" value={contact.email} disabled={!editing}
                  onChange={(e) => handleChange('email', e.target.value)}
                  style={fieldStyle(editing)}
                />
              </div>

              <div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--gray-700)', marginBottom: '0.4rem' }}>
                  <MapPin size={14} /> Home Address
                </label>
                <input
                  type="text" value={contact.address} disabled={!editing}
                  onChange={(e) => handleChange('address', e.target.value)}
                  style={fieldStyle(editing)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
