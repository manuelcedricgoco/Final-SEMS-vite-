// src/components/admin/Settings.jsx
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

export default function Settings() {
  const { currentUser, updateUser } = useAuth()
  const [tab, setTab] = useState('personal')
  const [form, setForm] = useState({
    firstName: currentUser?.firstName || '',
    middleName: currentUser?.middleName || '',
    lastName: currentUser?.lastName || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
  })
  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' })
  const [showPw, setShowPw] = useState({ current: false, newPw: false, confirm: false })
  const [saved, setSaved] = useState(false)
  const [pwError, setPwError] = useState('')
  const [pwSuccess, setPwSuccess] = useState(false)

  const handleSave = () => {
    updateUser(currentUser.id, {
      firstName: form.firstName,
      middleName: form.middleName,
      lastName: form.lastName,
      name: `${form.firstName} ${form.middleName} ${form.lastName}`.replace(/\s+/g, ' ').trim(),
      email: form.email,
      phone: form.phone,
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const handleReset = () => {
    setForm({
      firstName: currentUser?.firstName || '',
      middleName: currentUser?.middleName || '',
      lastName: currentUser?.lastName || '',
      email: currentUser?.email || '',
      phone: currentUser?.phone || '',
    })
  }

  const handleUpdatePw = () => {
    setPwError('')
    if (!pwForm.current) return setPwError('Enter your current password.')
    if (pwForm.current !== currentUser.password) return setPwError('Current password is incorrect.')
    if (pwForm.newPw.length < 8) return setPwError('New password must be at least 8 characters.')
    if (pwForm.newPw !== pwForm.confirm) return setPwError('Passwords do not match.')
    updateUser(currentUser.id, { password: pwForm.newPw })
    setPwSuccess(true)
    setPwForm({ current: '', newPw: '', confirm: '' })
    setTimeout(() => setPwSuccess(false), 2500)
  }

  const initials = currentUser?.name.split(' ').map(n => n[0]).slice(0, 2).join('') || 'U'

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Account Settings</div>
        <div className="page-sub">Manage your profile, contact details, and security</div>
      </div>

      <div className="card" style={{ maxWidth: 680 }}>
        {/* Tab Headers */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', marginBottom: 28, gap: 0 }}>
          {['personal', 'security'].map(t => (
            <button
              key={t} onClick={() => setTab(t)}
              style={{
                padding: '12px 20px', background: 'none', border: 'none', cursor: 'pointer',
                fontSize: 13.5, fontWeight: 500,
                color: tab === t ? 'var(--primary)' : 'var(--text-muted)',
                borderBottom: tab === t ? '2px solid var(--primary)' : '2px solid transparent',
                marginBottom: -1,
              }}
            >
              {t === 'personal' ? 'Personal Info' : 'Security'}
            </button>
          ))}
        </div>

        {tab === 'personal' && (
          <div>
            {/* Avatar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 28 }}>
              <div className="user-avatar" style={{ width: 72, height: 72, fontSize: 22, borderRadius: '50%' }}>{initials}</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{currentUser?.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>JPG, PNG or WEBP — max 2 MB</div>
                <button className="btn btn-outline btn-sm">⬆ Upload Photo</button>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20, marginBottom: 6, fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px', color: 'var(--text-muted)', textAlign: 'center' }}>
              BASIC INFORMATION
            </div>

            {saved && <div className="alert" style={{ background: '#dcfce7', color: '#16a34a', marginBottom: 16 }}>✓ Changes saved successfully!</div>}

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">First Name <span>*</span></label>
                <input className="form-input" value={form.firstName} onChange={e => setForm(p => ({ ...p, firstName: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Middle Name</label>
                <input className="form-input" value={form.middleName} onChange={e => setForm(p => ({ ...p, middleName: e.target.value }))} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Last Name <span>*</span></label>
              <input className="form-input" value={form.lastName} onChange={e => setForm(p => ({ ...p, lastName: e.target.value }))} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Email Address <span>*</span></label>
                <input className="form-input" type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input className="form-input" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="09XXXXXXXXX" />
              </div>
            </div>
            {currentUser?.role && (
              <div className="form-group">
                <label className="form-label">Account Role</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ background: 'var(--primary-light)', color: 'var(--primary)', borderRadius: 6, padding: '6px 14px', fontSize: 13, fontWeight: 600 }}>
                    {currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)}
                  </span>
                  <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Role cannot be changed here</span>
                </div>
              </div>
            )}
            <div className="form-actions">
              <button className="btn btn-outline" onClick={handleReset}>↩ Reset</button>
              <button className="btn btn-primary" onClick={handleSave}>💾 Save Changes</button>
            </div>
          </div>
        )}

        {tab === 'security' && (
          <div>
            <div style={{ borderBottom: '1px solid var(--border)', paddingBottom: 12, marginBottom: 20, fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px', color: 'var(--text-muted)', textAlign: 'center' }}>
              CHANGE PASSWORD
            </div>

            {pwError && <div className="alert alert-error" style={{ marginBottom: 16 }}>{pwError}</div>}
            {pwSuccess && <div className="alert" style={{ background: '#dcfce7', color: '#16a34a', marginBottom: 16 }}>✓ Password updated successfully!</div>}

            <div className="form-group">
              <label className="form-label">Current Password <span>*</span></label>
              <div style={{ position: 'relative' }}>
                <input
                  className="form-input" type={showPw.current ? 'text' : 'password'}
                  placeholder="Enter your current password"
                  value={pwForm.current} onChange={e => setPwForm(p => ({ ...p, current: e.target.value }))}
                  style={{ paddingRight: 40 }}
                />
                <button onClick={() => setShowPw(p => ({ ...p, current: !p.current }))}
                  style={{ position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',color:'var(--text-muted)' }}>
                  👁
                </button>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">New Password <span>*</span></label>
                <div style={{ position: 'relative' }}>
                  <input
                    className="form-input" type={showPw.newPw ? 'text' : 'password'}
                    placeholder="Min. 8 characters"
                    value={pwForm.newPw} onChange={e => setPwForm(p => ({ ...p, newPw: e.target.value }))}
                    style={{ paddingRight: 40 }}
                  />
                  <button onClick={() => setShowPw(p => ({ ...p, newPw: !p.newPw }))}
                    style={{ position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',color:'var(--text-muted)' }}>
                    👁
                  </button>
                </div>
                {pwForm.newPw && <div className="form-hint">{pwForm.newPw.length < 8 ? 'Enter a new password' : '✓ Strong'}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Confirm Password <span>*</span></label>
                <div style={{ position: 'relative' }}>
                  <input
                    className="form-input" type={showPw.confirm ? 'text' : 'password'}
                    placeholder="Re-enter new password"
                    value={pwForm.confirm} onChange={e => setPwForm(p => ({ ...p, confirm: e.target.value }))}
                    style={{ paddingRight: 40 }}
                  />
                  <button onClick={() => setShowPw(p => ({ ...p, confirm: !p.confirm }))}
                    style={{ position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',color:'var(--text-muted)' }}>
                    👁
                  </button>
                </div>
              </div>
            </div>
            <div className="form-actions">
              <button className="btn btn-outline" onClick={() => setPwForm({ current: '', newPw: '', confirm: '' })}>↩ Clear</button>
              <button className="btn btn-primary" onClick={handleUpdatePw}>🔒 Update Password</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}