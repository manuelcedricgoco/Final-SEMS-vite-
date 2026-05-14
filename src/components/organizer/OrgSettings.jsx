// src/components/organizer/OrgSettings.jsx
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

export default function OrgSettings() {
  const { currentUser, updateUser, orgs } = useAuth()
  const [form, setForm] = useState({
    firstName: currentUser?.firstName || '',
    middleName: currentUser?.middleName || '',
    lastName: currentUser?.lastName || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    studentNo: currentUser?.studentNo || '',
  })
  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' })
  const [showPw, setShowPw] = useState({ current: false, newPw: false, confirm: false })
  const [saved, setSaved] = useState(false)
  const [pwError, setPwError] = useState('')
  const [pwSuccess, setPwSuccess] = useState(false)

  const myOrg = orgs.find(o => o.id === currentUser?.orgId)
  const initials = currentUser?.name.split(' ').map(n => n[0]).slice(0, 2).join('') || 'U'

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

  const handleUpdatePw = () => {
    setPwError('')
    if (!pwForm.current) return setPwError('Enter your current password.')
    if (pwForm.current !== currentUser.password) return setPwError('Current password is incorrect.')
    if (pwForm.newPw.length < 8) return setPwError('New password must be at least 8 characters.')
    if (!/[A-Z]/.test(pwForm.newPw)) return setPwError('Must contain an uppercase letter.')
    if (!/[0-9]/.test(pwForm.newPw)) return setPwError('Must contain a number.')
    if (!/[^A-Za-z0-9]/.test(pwForm.newPw)) return setPwError('Must contain a special character.')
    if (pwForm.newPw !== pwForm.confirm) return setPwError('Passwords do not match.')
    updateUser(currentUser.id, { password: pwForm.newPw })
    setPwSuccess(true)
    setPwForm({ current: '', newPw: '', confirm: '' })
    setTimeout(() => setPwSuccess(false), 2500)
  }

  const pwStrength = (pw) => {
    const checks = [pw.length >= 8, /[A-Z]/.test(pw), /[0-9]/.test(pw), /[^A-Za-z0-9]/.test(pw)]
    return checks.filter(Boolean).length
  }
  const strength = pwStrength(pwForm.newPw)

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Account Settings</div>
        <div className="page-sub">Manage your profile information and preferences.</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 24 }}>
        {/* Left profile card */}
        <div className="card" style={{ alignSelf: 'start' }}>
          <div style={{ textAlign: 'center', marginBottom: 16 }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,#4361ee,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 22, margin: '0 auto 10px', position: 'relative' }}>
              {initials}
              <div style={{ width: 14, height: 14, background: '#22c55e', borderRadius: '50%', position: 'absolute', bottom: 4, right: 4, border: '2px solid white' }} />
            </div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{currentUser?.name}</div>
            <div style={{ background: '#eff6ff', color: 'var(--primary)', borderRadius: 12, padding: '2px 10px', fontSize: 12, display: 'inline-block', margin: '6px 0' }}>{currentUser?.department}</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{currentUser?.email}</div>
          </div>
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14 }}>
            {[
              { icon: '🎓', label: 'Student No.', value: currentUser?.studentNo },
              { icon: '📞', label: 'Phone', value: currentUser?.phone || '—' },
            ].map(f => (
              <div key={f.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 12.5 }}>
                <span style={{ color: 'var(--text-muted)' }}>{f.icon} {f.label}</span>
                <span style={{ fontWeight: 500 }}>{f.value}</span>
              </div>
            ))}
          </div>
          {myOrg && (
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14, marginTop: 8 }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px', marginBottom: 10 }}>
                🏛 Org Logo
                <span style={{ background: '#eff6ff', color: 'var(--primary)', borderRadius: 6, padding: '1px 6px', fontSize: 10, marginLeft: 6 }}>ORG</span>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ width: 70, height: 70, borderRadius: '50%', background: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 14, margin: '0 auto 8px' }}>PADC</div>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{myOrg.name}</div>
              </div>
            </div>
          )}
        </div>

        {/* Right forms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Edit Profile */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <span style={{ color: 'var(--primary)' }}>✏️</span>
              <span style={{ fontWeight: 700, fontSize: 16 }}>Edit Profile</span>
            </div>

            {/* Photo upload */}
            <div style={{ border: '2px dashed #d1fae5', background: '#f0fdf4', borderRadius: 10, padding: 20, textAlign: 'center', marginBottom: 20 }}>
              <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.5px', color: 'var(--text-muted)', marginBottom: 10 }}>PROFILE PICTURE</div>
              <div style={{ color: '#22c55e', fontSize: 24, marginBottom: 6 }}>☁</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Click to upload or drag &amp; drop</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>JPG, PNG up to 2 MB</div>
            </div>

            {saved && <div className="alert" style={{ background: '#dcfce7', color: '#16a34a', marginBottom: 16 }}>✓ Changes saved successfully!</div>}

            <div className="form-row-3" style={{ marginBottom: 0 }}>
              <div className="form-group">
                <label className="form-label"><span style={{ color:'var(--text-muted)',marginRight:4 }}>👤</span>First Name <span>*</span></label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position:'absolute',left:10,top:'50%',transform:'translateY(-50%)',color:'var(--text-muted)',fontSize:14 }}>👤</span>
                  <input className="form-input" style={{ paddingLeft:32 }} value={form.firstName} onChange={e => setForm(p => ({ ...p, firstName: e.target.value }))} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Middle Name</label>
                <input className="form-input" value={form.middleName} onChange={e => setForm(p => ({ ...p, middleName: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Last Name <span>*</span></label>
                <input className="form-input" value={form.lastName} onChange={e => setForm(p => ({ ...p, lastName: e.target.value }))} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Email</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position:'absolute',left:10,top:'50%',transform:'translateY(-50%)',color:'var(--text-muted)',fontSize:13 }}>✉</span>
                  <input className="form-input" style={{ paddingLeft:30 }} type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Student No.</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position:'absolute',left:10,top:'50%',transform:'translateY(-50%)',color:'var(--text-muted)',fontSize:13 }}>🔒</span>
                  <input className="form-input" style={{ paddingLeft:30, background:'var(--bg)', color:'var(--text-muted)' }} value={form.studentNo} readOnly />
                </div>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position:'absolute',left:10,top:'50%',transform:'translateY(-50%)',color:'var(--text-muted)',fontSize:13 }}>📞</span>
                <input className="form-input" style={{ paddingLeft:30 }} value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="09XXXXXXXXX" />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="btn btn-outline" onClick={() => setForm({ firstName: currentUser.firstName, middleName: currentUser.middleName, lastName: currentUser.lastName, email: currentUser.email, phone: currentUser.phone, studentNo: currentUser.studentNo })}>↩ Reset</button>
              <button className="btn" style={{ background: '#22c55e', color: 'white', width: '100%', maxWidth: 240, justifyContent: 'center' }} onClick={handleSave}>💾 Save Changes</button>
            </div>
          </div>

          {/* Org Logo */}
          {myOrg && (
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span>🏛</span>
                <span style={{ fontWeight: 700, fontSize: 15 }}>Organization Logo</span>
                <span style={{ background: '#eff6ff', color: 'var(--primary)', borderRadius: 12, padding: '2px 8px', fontSize: 11 }}>{myOrg.name}</span>
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 16 }}>This logo appears on your organization's events and public profile.</div>
              <div style={{ border: '2px dashed #c4b5fd', background: '#f5f3ff', borderRadius: 10, padding: 24, textAlign: 'center', marginBottom: 14, cursor: 'pointer' }}>
                <div style={{ width: 70, height: 70, borderRadius: '50%', background: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 16, margin: '0 auto 8px' }}>PADC</div>
                <div style={{ fontSize: 13, color: '#7c3aed', fontWeight: 500 }}>Click to replace logo</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>PNG, JPG, SVG, WEBP — max 5 MB</div>
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                <button className="btn btn-outline">↩ Reset</button>
                <button className="btn" style={{ background: '#7c3aed', color: 'white', justifyContent: 'center', flex: 1 }}>🖼 Replace Logo</button>
              </div>
            </div>
          )}

          {/* Security */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span>🔒</span>
                <span style={{ fontWeight: 700, fontSize: 15 }}>Security</span>
              </div>
              <span style={{ background: '#fee2e2', color: '#dc2626', borderRadius: 6, padding: '2px 10px', fontSize: 11, fontWeight: 700 }}>PROTECTED</span>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 20 }}>Change your password. You'll be logged out of all other devices afterward.</div>

            {pwError && <div className="alert alert-error" style={{ marginBottom: 14 }}>{pwError}</div>}
            {pwSuccess && <div className="alert" style={{ background: '#dcfce7', color: '#16a34a', marginBottom: 14 }}>✓ Password updated successfully!</div>}

            <div className="form-group">
              <label className="form-label"><span style={{ marginRight:4 }}>🔑</span>Current Password <span>*</span></label>
              <div style={{ position: 'relative' }}>
                <span style={{ position:'absolute',left:10,top:'50%',transform:'translateY(-50%)',color:'var(--text-muted)' }}>🔑</span>
                <input className="form-input" style={{ paddingLeft:32 }} type={showPw.current ? 'text' : 'password'} value={pwForm.current} onChange={e => setPwForm(p => ({ ...p, current: e.target.value }))} />
                <button onClick={() => setShowPw(p => ({ ...p, current: !p.current }))} style={{ position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',color:'var(--text-muted)' }}>👁</button>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label"><span style={{ marginRight:4 }}>🔒</span>New Password <span>*</span></label>
              <div style={{ position: 'relative' }}>
                <span style={{ position:'absolute',left:10,top:'50%',transform:'translateY(-50%)',color:'var(--text-muted)' }}>🔒</span>
                <input className="form-input" style={{ paddingLeft:32 }} type={showPw.newPw ? 'text' : 'password'} value={pwForm.newPw} onChange={e => setPwForm(p => ({ ...p, newPw: e.target.value }))} placeholder="New password" />
                <button onClick={() => setShowPw(p => ({ ...p, newPw: !p.newPw }))} style={{ position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',color:'var(--text-muted)' }}>👁</button>
              </div>
              {pwForm.newPw && (
                <div style={{ marginTop: 8 }}>
                  <div style={{ height: 4, background: '#e2e8f0', borderRadius: 2, marginBottom: 8 }}>
                    <div style={{ width: `${(strength/4)*100}%`, height: '100%', background: strength < 2 ? '#ef4444' : strength < 4 ? '#f59e0b' : '#22c55e', borderRadius: 2, transition: 'width .3s' }} />
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Strength</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, marginTop: 6 }}>
                    {[
                      { label: '8+ characters', ok: pwForm.newPw.length >= 8 },
                      { label: 'Uppercase letter', ok: /[A-Z]/.test(pwForm.newPw) },
                      { label: 'Number', ok: /[0-9]/.test(pwForm.newPw) },
                      { label: 'Special character', ok: /[^A-Za-z0-9]/.test(pwForm.newPw) },
                    ].map(c => (
                      <div key={c.label} style={{ fontSize: 11.5, color: c.ok ? '#22c55e' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                        {c.ok ? '✓' : '○'} {c.label}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="form-group">
              <label className="form-label"><span style={{ marginRight:4 }}>✓</span>Confirm Password <span>*</span></label>
              <div style={{ position: 'relative' }}>
                <span style={{ position:'absolute',left:10,top:'50%',transform:'translateY(-50%)',color:'var(--text-muted)' }}>✓</span>
                <input className="form-input" style={{ paddingLeft:32 }} type={showPw.confirm ? 'text' : 'password'} value={pwForm.confirm} onChange={e => setPwForm(p => ({ ...p, confirm: e.target.value }))} placeholder="Re-enter new password" />
                <button onClick={() => setShowPw(p => ({ ...p, confirm: !p.confirm }))} style={{ position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',color:'var(--text-muted)' }}>👁</button>
              </div>
            </div>

            {/* Security notice */}
            <div style={{ background: '#fefce8', border: '1px solid #fde68a', borderRadius: 8, padding: '12px 16px', marginBottom: 16, fontSize: 12.5 }}>
              <div style={{ fontWeight: 700, color: '#d97706', marginBottom: 6 }}>⚠ Security Notice</div>
              <ul style={{ paddingLeft: 16, color: 'var(--text-muted)', lineHeight: 1.8 }}>
                <li>You will be logged out of all other devices</li>
                <li>Cannot reuse your last 3 passwords</li>
                <li>A notification will be sent to {currentUser?.email}</li>
              </ul>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-outline" onClick={() => setPwForm({ current: '', newPw: '', confirm: '' })}>↩ Clear</button>
              <button className="btn btn-danger" style={{ flex: 1, justifyContent: 'center' }} onClick={handleUpdatePw}>🔒 Update Password</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}