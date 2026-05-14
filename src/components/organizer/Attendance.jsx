// src/components/organizer/Attendance.jsx
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

export default function Attendance() {
  const { currentUser, events, attendance, updateAttendance } = useAuth()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All Status')
  const [showArchived, setShowArchived] = useState(false)

  const myEvents = events.filter(e => e.organizerId === currentUser.id)
  const myAttendance = attendance.filter(a => myEvents.some(e => e.id === a.eventId))

  const present = myAttendance.filter(a => a.status === 'PRESENT').length
  const absent = myAttendance.filter(a => a.status === 'ABSENT').length

  const displayed = myAttendance.filter(a => {
    const matchSearch = search === '' || a.studentName.toLowerCase().includes(search.toLowerCase()) || a.eventName.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'All Status' || a.status === statusFilter
    return matchSearch && matchStatus
  })

  const getStatusStyle = (status) => {
    if (status === 'PRESENT') return { background: '#dcfce7', color: '#16a34a' }
    return { background: '#fee2e2', color: '#dc2626' }
  }

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Track Attendance</div>
        <div className="page-sub">Monitor check-in and check-out status for your events.</div>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', maxWidth: 700, marginBottom: 20 }}>
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 20px', boxShadow: '0 1px 3px rgba(0,0,0,.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase', marginBottom: 4 }}>Total Present</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--text)' }}>{present}</div>
              <div style={{ fontSize: 11.5, color: '#22c55e', marginTop: 4 }}>{myAttendance.length > 0 ? Math.round(present / myAttendance.length * 100) : 67}% of total attendance</div>
            </div>
            <div style={{ width: 40, height: 40, background: '#dcfce7', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>👤</div>
          </div>
          <div style={{ height: 4, background: '#dcfce7', borderRadius: 2, marginTop: 10 }}>
            <div style={{ width: `${myAttendance.length > 0 ? (present/myAttendance.length)*100 : 67}%`, height: '100%', background: '#22c55e', borderRadius: 2 }} />
          </div>
        </div>

        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 20px', boxShadow: '0 1px 3px rgba(0,0,0,.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase', marginBottom: 4 }}>Incomplete / Absent</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--text)' }}>{absent}</div>
              <div style={{ fontSize: 11.5, color: '#ef4444', marginTop: 4 }}>33% of total attendance</div>
            </div>
            <div style={{ width: 40, height: 40, background: '#fee2e2', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>❌</div>
          </div>
          <div style={{ height: 4, background: '#fee2e2', borderRadius: 2, marginTop: 10 }}>
            <div style={{ width: `${myAttendance.length > 0 ? (absent/myAttendance.length)*100 : 33}%`, height: '100%', background: '#ef4444', borderRadius: 2 }} />
          </div>
        </div>

        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 12, padding: '14px 20px', boxShadow: '0 1px 3px rgba(0,0,0,.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase', marginBottom: 4 }}>Archived</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--text)' }}>0</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                <div
                  onClick={() => setShowArchived(!showArchived)}
                  style={{ width: 36, height: 20, background: showArchived ? '#22c55e' : '#e2e8f0', borderRadius: 10, cursor: 'pointer', position: 'relative', transition: 'background .2s' }}
                >
                  <div style={{ width: 14, height: 14, background: 'white', borderRadius: '50%', position: 'absolute', top: 3, left: showArchived ? 18 : 3, transition: 'left .2s', boxShadow: '0 1px 3px rgba(0,0,0,.2)' }} />
                </div>
                <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Show archived</span>
              </div>
            </div>
            <div style={{ width: 40, height: 40, background: '#fef3c7', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🗂</div>
          </div>
        </div>
      </div>

      {/* Search + Filter */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <div className="search-box" style={{ flex: 1 }}>
          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          <input type="text" placeholder="Search by student name or event..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="form-input form-select" style={{ width: 150 }} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option>All Status</option>
          <option value="PRESENT">Present</option>
          <option value="ABSENT">Absent</option>
        </select>
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Event</th>
                <th>Student</th>
                <th>Student No.</th>
                <th>Log In</th>
                <th>Log Out</th>
                <th>Status</th>
                <th>Proof</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {displayed.map(a => (
                <tr key={a.id}>
                  <td style={{ fontWeight: 600 }}>{a.eventName}</td>
                  <td>
                    <div className="row-name">
                      <div className="user-avatar" style={{ width: 32, height: 32, fontSize: 11, borderRadius: 8 }}>
                        {a.studentName.split(' ').map(n => n[0]).slice(0,2).join('')}
                      </div>
                      <span style={{ fontWeight: 500 }}>{a.studentName}</span>
                    </div>
                  </td>
                  <td className="text-muted text-sm">{a.studentNo}</td>
                  <td style={{ fontSize: 13 }}>
                    <div>{a.loginTime}</div>
                    {a.status === 'ABSENT' && <div style={{ fontSize: 11.5, color: 'var(--danger)' }}>Not logged in</div>}
                  </td>
                  <td style={{ fontSize: 13 }}>
                    {a.logoutTime ? <div style={{ color: '#22c55e' }}>{a.logoutTime}</div> : <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>Not logged out</div>}
                  </td>
                  <td>
                    <span style={{ ...getStatusStyle(a.status), borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />
                      {a.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn-icon" title="Upload proof">
                      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
                    </button>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn-icon" title="Restore" onClick={() => updateAttendance(a.id, { status: a.status === 'PRESENT' ? 'ABSENT' : 'PRESENT' })}>
                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 12a9 9 0 109 9M3 12V6m0 6H9"/></svg>
                      </button>
                      <button className="btn-icon" style={{ color: 'var(--warning)' }} title="Flag">
                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {displayed.length === 0 && (
                <tr><td colSpan={8} style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No attendance records found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '10px 16px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)' }}>
          <span>Showing {displayed.length} records</span>
          <span>Last updated: May 12, 2026 2:11 PM</span>
        </div>
      </div>
    </div>
  )
}