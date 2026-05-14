// src/components/student/StudentSettings.jsx
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

const YEAR_LEVELS = ['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year']
const DEPARTMENTS = ['BS Information Technology', 'BS Operational Management', 'BS Financial Management', 'Bachelor of Elementary Education', 'BS Nursing', 'BS Accountancy']

export default function StudentSettings() {
  const { currentUser, updateUser } = useAuth()
  const [tab, setTab] = useState('profile')
  const [form, setForm] = useState({
    firstName: currentUser?.firstName || '',
    middleName: currentUser?.middleName || '',
    lastName: currentUser?.lastName || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    department: currentUser?.department || '',
    yearLevel: currentUser?.yearLevel || '4th Year',
    section: currentUser?.section?.replace('Section ', '') || 'C',
  })
  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' })
  const [showPw, setShowPw] = useState({ current: false, newPw: false, confirm: false })
  const [saved, setSaved] = useState(false)
  const [pwError, setPwError] = useState('')
  const [pwSuccess, setPwSuccess] = useState(false)

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase()
  const initials = currentUser?.name.split(' ').map(n => n[0]).slice(0, 2).join('')

  const handleSave = () => {
    updateUser(currentUser.id, {
      ...form,
      name: `${form.firstName} ${form.middleName} ${form.lastName}`.replace(/\s+/g, ' ').trim(),
      section: `Section ${form.section}`,
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const handleUpdatePw = () => {
    setPwError('')
    if (!pwForm.current) return setPwError('Enter your current password.')
    if (pwForm.current !== currentUser.password) return setPwError('Current password is incorrect.')
    if (pwForm.newPw.length < 8) return setPwError('Minimum 8 characters.')
    if (pwForm.newPw !== pwForm.confirm) return setPwError('Passwords do not match.')
    updateUser(currentUser.id, { password: pwForm.newPw })
    setPwSuccess(true)
    setPwForm({ current: '', newPw: '', confirm: '' })
    setTimeout(() => setPwSuccess(false), 2500)
  }

  return (
    <div className="student-page">
      {/* Header */}
      <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#7c3aed', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 20, height: 2, background: '#7c3aed', borderRadius: 2 }} /> {today}
          </div>
          <div style={{ fontSize: 28, fontWeight: 900 }}>Account Settings</div>
          <div style={{ fontSize: 13.5, color: '#9ca3af', marginTop: 4 }}>Manage your profile information and account security.</div>
        </div>
        <button style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 10, padding: '8px 16px', fontSize: 13, cursor: 'pointer' }}>🎨 Theme</button>
      </div>

      {/* Tab Buttons */}
      <div style={{ display: 'flex', gap: 0, marginBottom: 0, background: 'white', borderRadius: '12px 12px 0 0', border: '1px solid #e5e7eb', borderBottom: 'none', width: 'fit-content' }}>
        {[
          { key: 'profile', label: 'Profile', icon: '👤' },
          { key: 'security', label: 'Security', icon: '🔒' },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            style={{
              padding: '12px 28px', background: tab === t.key ? '#7c3aed' : 'transparent',
              color: tab === t.key ? 'white' : '#6b7280', border: 'none', cursor: 'pointer',
              fontSize: 14, fontWeight: 600, borderRadius: tab === t.key ? (t.key === 'profile' ? '12px 0 0 0' : '0 12px 0 0') : 0,
              display: 'flex', alignItems: 'center', gap: 6, transition: 'all .15s',
            }}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Progress bar */}
      <div style={{ height: 4, background: 'linear-gradient(90deg,#7c3aed,#22c55e)', borderRadius: 0 }} />

      {/* Profile Tab */}
      {tab === 'profile' && (
        <div style={{ background: 'white', border: '1px solid #e5e7eb', borderTop: 'none', borderRadius: '0 0 16px 16px', padding: 28 }}>
          {/* Profile Information Section */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid #f3f4f6' }}>
            <div style={{ width: 36, height: 36, background: '#f5f3ff', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>👤</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>Profile Information</div>
              <div style={{ fontSize: 12.5, color: '#9ca3af' }}>Update your personal details</div>
            </div>
          </div>

          {saved && <div style={{ background: '#dcfce7', color: '#16a34a', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13, fontWeight: 500 }}>✓ Changes saved successfully!</div>}

          {/* Profile picture */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24, padding: '16px', background: '#f9fafb', borderRadius: 12 }}>
            <div style={{ width: 70, height: 70, borderRadius: '50%', border: '3px solid #c4b5fd', background: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 20 }}>{initials}</div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 6 }}>Profile Picture</div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <button style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: 8, padding: '7px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Choose File</button>
                <span style={{ fontSize: 12.5, color: '#9ca3af' }}>No file chosen</span>
              </div>
              <div style={{ fontSize: 11.5, color: '#9ca3af', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                ℹ JPG, PNG, GIF, WebP — max 2 MB
              </div>
            </div>
          </div>

          <div className="form-row" style={{ marginBottom: 0 }}>
            <div className="form-group">
              <label className="form-label" style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '.8px', display: 'flex', alignItems: 'center', gap: 5 }}>
                🎓 STUDENT NUMBER
              </label>
              <input className="form-input" style={{ background: '#f9fafb', color: '#9ca3af' }} value={currentUser.studentNo} readOnly />
            </div>
            <div className="form-group">
              <label className="form-label" style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '.8px', display: 'flex', alignItems: 'center', gap: 5 }}>
                🔒 DEPARTMENT
              </label>
              <input className="form-input" style={{ background: '#f9fafb', color: '#9ca3af' }} value={form.department} readOnly />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '.8px', display: 'flex', alignItems: 'center', gap: 5 }}>✉ EMAIL ADDRESS</label>
              <input className="form-input" type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label" style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '.8px', display: 'flex', alignItems: 'center', gap: 5 }}>👤 FIRST NAME</label>
              <input className="form-input" value={form.firstName} onChange={e => setForm(p => ({ ...p, firstName: e.target.value }))} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '.8px', display: 'flex', alignItems: 'center', gap: 5 }}>👤 MIDDLE NAME</label>
              <input className="form-input" value={form.middleName} onChange={e => setForm(p => ({ ...p, middleName: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label" style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '.8px', display: 'flex', alignItems: 'center', gap: 5 }}>👤 LAST NAME</label>
              <input className="form-input" value={form.lastName} onChange={e => setForm(p => ({ ...p, lastName: e.target.value }))} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '.8px', display: 'flex', alignItems: 'center', gap: 5 }}>🎓 YEAR LEVEL</label>
              <select className="form-input form-select" value={form.yearLevel} onChange={e => setForm(p => ({ ...p, yearLevel: e.target.value }))}>
                {YEAR_LEVELS.map(y => <option key={y}>{y}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label" style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '.8px', display: 'flex', alignItems: 'center', gap: 5 }}>👥 SECTION</label>
              <input className="form-input" value={form.section} onChange={e => setForm(p => ({ ...p, section: e.target.value }))} placeholder="e.g. C" />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '.8px', display: 'flex', alignItems: 'center', gap: 5 }}>📞 PHONE NUMBER</label>
            <input className="form-input" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+63 XXXXXXXXXX" />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: '1px solid #f3f4f6', marginTop: 8 }}>
            <span style={{ fontSize: 12, color: '#9ca3af', display: 'flex', alignItems: 'center', gap: 5 }}>🕐 Last updated: May 14, 2026</span>
            <button
              style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: 12, padding: '11px 28px', fontSize: 14, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}
              onClick={handleSave}
            >
              💾 Save Changes
            </button>
          </div>
        </div>
      )}

      {/* Security Tab */}
      {tab === 'security' && (
        <div style={{ background: 'white', border: '1px solid #e5e7eb', borderTop: 'none', borderRadius: '0 0 16px 16px', padding: 28 }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>Change Password</div>
          <div style={{ fontSize: 13, color: '#9ca3af', marginBottom: 20 }}>Update your password to keep your account secure.</div>

          {pwError && <div style={{ background: '#fee2e2', color: '#dc2626', borderRadius: 8, padding: '10px 14px', marginBottom: 14, fontSize: 13 }}>{pwError}</div>}
          {pwSuccess && <div style={{ background: '#dcfce7', color: '#16a34a', borderRadius: 8, padding: '10px 14px', marginBottom: 14, fontSize: 13, fontWeight: 500 }}>✓ Password updated!</div>}

          {[
            { key: 'current', label: 'Current Password', placeholder: 'Enter current password' },
            { key: 'newPw', label: 'New Password', placeholder: 'Min. 8 characters' },
            { key: 'confirm', label: 'Confirm Password', placeholder: 'Re-enter new password' },
          ].map(f => (
            <div key={f.key} className="form-group">
              <label className="form-label">{f.label}</label>
              <div style={{ position: 'relative' }}>
                <input
                  className="form-input"
                  type={showPw[f.key] ? 'text' : 'password'}
                  placeholder={f.placeholder}
                  value={pwForm[f.key]}
                  onChange={e => setPwForm(p => ({ ...p, [f.key]: e.target.value }))}
                  style={{ paddingRight: 40 }}
                />
                <button onClick={() => setShowPw(p => ({ ...p, [f.key]: !p[f.key] }))} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', fontSize: 16 }}>👁</button>
              </div>
            </div>
          ))}

          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            <button style={{ flex: 1, padding: '11px', border: '1px solid #e5e7eb', borderRadius: 12, background: 'white', fontSize: 14, fontWeight: 600, cursor: 'pointer' }} onClick={() => setPwForm({ current: '', newPw: '', confirm: '' })}>
              Clear
            </button>
            <button style={{ flex: 2, padding: '11px', border: 'none', borderRadius: 12, background: '#7c3aed', color: 'white', fontSize: 14, fontWeight: 700, cursor: 'pointer' }} onClick={handleUpdatePw}>
              🔒 Update Password
            </button>
          </div>
        </div>
      )}
    </div>
  )
}