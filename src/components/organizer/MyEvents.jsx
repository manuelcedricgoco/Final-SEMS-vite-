// src/components/organizer/MyEvents.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function MyEvents() {
  const { currentUser, events, registrations, announcements, deleteEvent, addAnnouncement, deleteAnnouncement } = useAuth()
  const navigate = useNavigate()
  const [filter, setFilter] = useState('All')
  const [showAnnModal, setShowAnnModal] = useState(false)
  const [annForm, setAnnForm] = useState({ title: '', body: '', department: 'BS Information Technology', isPinned: false })

  const myEvents = events.filter(e => e.organizerId === currentUser.id && !e.archived)
  const approved = myEvents.filter(e => e.status === 'approved')
  const pending = myEvents.filter(e => e.status === 'pending')
  const ended = myEvents.filter(e => new Date(e.date) < new Date())

  const filtered = filter === 'All' ? myEvents :
    filter === 'Pending' ? pending :
    filter === 'Approved' ? approved :
    ended

  const myAnnouncements = announcements.filter(a => a.organizerId === currentUser.id)

  const getStatus = (e) => {
    if (e.status === 'pending') return { label: 'Pending', cls: 'badge-orange' }
    if (new Date(e.date) < new Date()) return { label: 'Ended', cls: 'badge-red', dot: '#ef4444' }
    return { label: 'Approved', cls: 'badge-green' }
  }

  const handleAddAnnouncement = () => {
    if (!annForm.title.trim()) return
    addAnnouncement({ ...annForm, organizerId: currentUser.id, createdBy: currentUser.firstName })
    setAnnForm({ title: '', body: '', department: 'BS Information Technology', isPinned: false })
    setShowAnnModal(false)
  }

  return (
    <div>
      <div className="page-header">
        <div className="page-title">My Events</div>
        <div className="page-sub">Manage events for <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{currentUser.organization}</span></div>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 20 }}>
        {[
          { label: 'Approved Events', value: approved.length, bar: '#22c55e', bg: '#dcfce7' },
          { label: 'Pending Events', value: pending.length, bar: '#f59e0b', bg: '#fef3c7' },
          { label: 'Ended Events', value: ended.length, bar: '#ef4444', bg: '#fee2e2' },
          { label: 'Total Events', value: myEvents.length, bar: '#4361ee', bg: '#eff6ff' },
        ].map(s => (
          <div key={s.label} className="stat-card" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500 }}>{s.label}</div>
            <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1 }}>{s.value}</div>
            <div style={{ height: 3, width: '100%', borderRadius: 2, background: s.bg }}>
              <div style={{ height: '100%', width: s.value > 0 ? '70%' : '0%', background: s.bar, borderRadius: 2 }} />
            </div>
          </div>
        ))}
      </div>

      {/* Filter tabs */}
      <div className="filter-tabs">
        {[
          { label: `All ${myEvents.length}`, key: 'All' },
          { label: `Pending ${pending.length}`, key: 'Pending' },
          { label: `Approved ${approved.length}`, key: 'Approved' },
          { label: `Ended ${ended.length}`, key: 'Ended' },
        ].map(f => (
          <button key={f.key} className={`filter-btn ${filter === f.key ? 'active' : ''}`} onClick={() => setFilter(f.key)} style={{ borderRadius: 20 }}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Event Cards */}
      {filtered.length === 0 ? (
        <div className="empty-state card">
          <div className="empty-icon">📅</div>
          <div className="empty-title">No Events Found</div>
          <div className="empty-sub">Create a new event to get started.</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16, marginBottom: 24 }}>
          {filtered.map(e => {
            const regs = registrations.filter(r => r.eventId === e.id).length
            const attended = e.attendees
            const st = getStatus(e)
            const borderColor = st.label === 'Ended' ? '#ef4444' : st.label === 'Pending' ? '#f59e0b' : '#22c55e'
            return (
              <div key={e.id} style={{ background: 'white', border: `2px solid ${borderColor}`, borderRadius: 12, padding: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <div>
                    <span style={{ fontWeight: 700, fontSize: 16 }}>{e.name}</span>
                    <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
                      {e.isRequired && <span style={{ background: '#fee2e2', color: '#dc2626', borderRadius: 12, padding: '1px 8px', fontSize: 11 }}>🔒 Restricted</span>}
                      <span style={{ background: '#f0fdf4', color: '#16a34a', borderRadius: 12, padding: '1px 8px', fontSize: 11 }}>📌 {e.type}</span>
                    </div>
                  </div>
                  <span className={`badge ${st.cls}`} style={{ alignSelf: 'flex-start' }}>{st.label}</span>
                </div>
                <div style={{ fontSize: 12 }}>
                  <span style={{ background: '#eff6ff', color: 'var(--primary)', borderRadius: 6, padding: '2px 8px', fontSize: 11 }}>🏢 {e.department}</span>
                </div>
                <div style={{ background: '#f8fafc', borderRadius: 8, padding: '8px 12px', margin: '10px 0', fontSize: 13 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                    <span>📅</span>
                    <strong>{new Date(e.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</strong>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{e.time} AM – {e.endTime} AM</div>
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 10 }}>📍 {e.venue}</div>
                <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center', marginBottom: 10 }}>
                  <div><div style={{ fontWeight: 700, fontSize: 16, color: 'var(--text)' }}>{regs}</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Registered</div></div>
                  <div><div style={{ fontWeight: 700, fontSize: 16, color: '#22c55e' }}>{attended}</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Attended</div></div>
                  <div><div style={{ fontWeight: 700, fontSize: 16, color: 'var(--primary)' }}>{e.maxAttendees}</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Capacity</div></div>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Filled</div>
                <div style={{ height: 4, background: '#e2e8f0', borderRadius: 2, marginBottom: 14 }}>
                  <div style={{ width: `${(regs / e.maxAttendees) * 100}%`, height: '100%', background: '#4361ee', borderRadius: 2 }} />
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-outline btn-sm" style={{ flex: 1, justifyContent: 'center', fontSize: 12 }} onClick={() => navigate('/organizer/registrations')}>
                    👁 Details
                  </button>
                  {!ended.includes(e) && (
                    <button className="btn btn-primary btn-sm" style={{ fontSize: 12 }} onClick={() => navigate('/organizer/qr-scanner')}>
                      QR
                    </button>
                  )}
                  <button className="btn-icon" style={{ color: 'var(--danger)' }} onClick={() => { if (window.confirm('Delete?')) deleteEvent(e.id) }}>
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Announcements Section */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>📢</span><span style={{ fontWeight: 700, fontSize: 16 }}>Announcements</span>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => setShowAnnModal(true)}>+ New Announcement</button>
        </div>
        {myAnnouncements.length === 0 ? (
          <div style={{ background: 'white', border: '1px dashed var(--border)', borderRadius: 10, padding: 24, textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
            Visible to <strong style={{ color: 'var(--primary)' }}>BS Information Technology</strong> only
          </div>
        ) : (
          myAnnouncements.map(a => (
            <div key={a.id} style={{ background: 'white', border: '2px solid #fef3c7', borderRadius: 10, padding: 16, marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontWeight: 700 }}>{a.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{a.body}</div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                    {a.isPinned && <span style={{ background: '#fef3c7', color: '#d97706', borderRadius: 12, padding: '1px 8px', fontSize: 11 }}>📌 Pinned</span>}
                    {a.department && <span style={{ background: '#eff6ff', color: 'var(--primary)', borderRadius: 12, padding: '1px 8px', fontSize: 11 }}>🏢 {a.department}</span>}
                  </div>
                </div>
                <button className="btn-icon" style={{ color: 'var(--danger)', alignSelf: 'flex-start' }} onClick={() => deleteAnnouncement(a.id)}>
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Announcement Modal */}
      {showAnnModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', borderRadius: 12, padding: 28, width: 440, boxShadow: '0 20px 40px rgba(0,0,0,.15)' }}>
            <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 20 }}>New Announcement</div>
            <div className="form-group">
              <label className="form-label">Title <span>*</span></label>
              <input className="form-input" value={annForm.title} onChange={e => setAnnForm(p => ({ ...p, title: e.target.value }))} placeholder="Announcement title" />
            </div>
            <div className="form-group">
              <label className="form-label">Body</label>
              <textarea className="form-input form-textarea" value={annForm.body} onChange={e => setAnnForm(p => ({ ...p, body: e.target.value }))} placeholder="Announcement content..." />
            </div>
            <div className="form-group">
              <label className="form-label">Department</label>
              <select className="form-input form-select" value={annForm.department} onChange={e => setAnnForm(p => ({ ...p, department: e.target.value }))}>
                <option>BS Information Technology</option>
                <option>BS Operational Management</option>
                <option>All Departments</option>
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <input type="checkbox" id="pin" checked={annForm.isPinned} onChange={e => setAnnForm(p => ({ ...p, isPinned: e.target.checked })) } />
              <label htmlFor="pin" style={{ fontSize: 13 }}>📌 Pin this announcement</label>
            </div>
            <div className="form-actions">
              <button className="btn btn-outline" onClick={() => setShowAnnModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAddAnnouncement}>Post</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}