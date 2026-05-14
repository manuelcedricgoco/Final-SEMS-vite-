// src/components/student/AttendanceHistory.jsx
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

export default function AttendanceHistory() {
  const { currentUser, attendance, registrations } = useAuth()
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('All Types')
  const [statusFilter, setStatusFilter] = useState('All Statuses')

  const myAtt = attendance.filter(a => a.studentId === currentUser.id)
  const myRegs = registrations.filter(r => r.studentId === currentUser.id)

  const attended = myAtt.filter(a => a.status === 'PRESENT').length
  const attRate = myRegs.length > 0 ? Math.round((attended / myRegs.length) * 100) : 50
  const withCheckIn = myAtt.filter(a => a.loginTime).length
  const fullSessions = myAtt.filter(a => a.loginTime && a.logoutTime).length

  const displayed = myAtt.filter(a => {
    const matchSearch = search === '' || a.eventName.toLowerCase().includes(search.toLowerCase()) || a.studentNo?.includes(search)
    const matchStatus = statusFilter === 'All Statuses' || (statusFilter === 'Present' ? a.status === 'PRESENT' : a.status === 'ABSENT')
    return matchSearch && matchStatus
  })

  const today = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })

  return (
    <div className="student-page">
      {/* Header */}
      <div style={{ background: 'white', borderRadius: 16, padding: '24px 28px', marginBottom: 24, boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: '#7c3aed', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>PARTICIPATION</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: 'var(--text)' }}>My Attendance</div>
            <div style={{ fontSize: 13.5, color: '#9ca3af', marginTop: 4 }}>Track your event check-ins, duration, and overall attendance rate.</div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 10, padding: '7px 14px', fontSize: 13, cursor: 'pointer' }}>🌙</button>
            <div style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 10, padding: '7px 14px', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
              📅 {today}
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="s-kpi-grid" style={{ marginBottom: 24 }}>
        {[
          { label: 'EVENTS ATTENDED', value: attended, color: '#7c3aed', bar: 'linear-gradient(90deg,#7c3aed,#a78bfa)', icon: '📋' },
          { label: 'ATTENDANCE RATE', value: `${attRate}%`, color: '#22c55e', bar: 'linear-gradient(90deg,#22c55e,#86efac)', icon: '📈' },
          { label: 'WITH CHECK-IN', value: withCheckIn, color: '#f59e0b', bar: 'linear-gradient(90deg,#f59e0b,#fcd34d)', icon: '→' },
          { label: 'FULL SESSIONS', value: fullSessions, color: '#3b82f6', bar: 'linear-gradient(90deg,#3b82f6,#93c5fd)', icon: '🕐' },
        ].map(k => (
          <div key={k.label} className="s-kpi-card" style={{ borderTopColor: k.color }}>
            <div className="s-kpi-live"><div className="s-kpi-dot" />Live</div>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: k.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, marginBottom: 10 }}>{k.icon}</div>
            <div className="s-kpi-value" style={{ color: k.color }}>{k.value}</div>
            <div className="s-kpi-label">{k.label}</div>
            <div className="s-kpi-bar" style={{ background: k.bar, opacity: .3 }} />
          </div>
        ))}
      </div>

      {/* Table Card */}
      <div style={{ background: 'white', borderRadius: 14, padding: 24, boxShadow: '0 1px 3px rgba(0,0,0,.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>🕐</span>
              <span style={{ fontWeight: 700, fontSize: 17 }}>Attendance History</span>
            </div>
            <div style={{ fontSize: 12.5, color: '#9ca3af', marginTop: 3 }}>All your event check-ins sorted by most recent</div>
          </div>
          <button style={{ background: '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0', borderRadius: 10, padding: '8px 14px', fontSize: 13, cursor: 'pointer', fontWeight: 600 }}>⬇ Export CSV</button>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, background: '#f9fafb', borderRadius: 10, padding: '8px 14px', border: '1px solid #e5e7eb', minWidth: 200 }}>
            <svg width="13" height="13" fill="none" stroke="#9ca3af" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input style={{ border: 'none', background: 'transparent', fontSize: 13, outline: 'none', width: '100%' }} placeholder="Search event, venue, organizer..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <select style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: '8px 12px', fontSize: 12.5, background: 'white' }} value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
            <option>All Types</option><option>Seminar</option><option>Workshop</option>
          </select>
          <select style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: '8px 12px', fontSize: 12.5, background: 'white' }} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option>All Statuses</option><option value="Present">Present</option><option value="Absent">Absent</option>
          </select>
          <input type="date" style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: '8px 12px', fontSize: 12.5, background: 'white' }} />
          <input type="date" style={{ border: '1px solid #e5e7eb', borderRadius: 10, padding: '8px 12px', fontSize: 12.5, background: 'white' }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: '#9ca3af', marginBottom: 10 }}>
          <span><strong style={{ color: 'var(--text)' }}>{displayed.length}</strong> record{displayed.length !== 1 ? 's' : ''} &nbsp; found</span>
          <div style={{ display: 'flex', gap: 10 }}>
            <span>Page 1/1</span>
            <select style={{ border: '1px solid #e5e7eb', borderRadius: 6, padding: '2px 8px', fontSize: 12, background: 'white' }}><option>25 / page</option></select>
          </div>
        </div>

        {displayed.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40, color: '#9ca3af', fontSize: 13 }}>No attendance records found.</div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f3f4f6' }}>
                {['Event ↕', 'Type ↕', 'Venue ↕', 'Check-in ↕', 'Check-out ↕', 'Duration', 'Status'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 12px', fontSize: 11, color: '#9ca3af', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.5px' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayed.map(a => (
                <tr key={a.id} style={{ borderBottom: '1px solid #f9fafb' }}>
                  <td style={{ padding: '12px 12px' }}>
                    <div style={{ fontWeight: 600 }}>{a.eventName}</div>
                    <div style={{ fontSize: 11.5, color: '#9ca3af' }}>{a.department || 'Programmers Animators Developers Clan'}</div>
                  </td>
                  <td style={{ padding: '12px 12px' }}>
                    <span style={{ background: '#f5f3ff', color: '#7c3aed', borderRadius: 12, padding: '3px 10px', fontSize: 12, fontWeight: 600 }}>Seminar</span>
                  </td>
                  <td style={{ padding: '12px 12px', color: '#6b7280', fontSize: 12.5 }}>
                    {a.eventName === 'PADCCV' ? 'Covered Court' : 'Auditorium'}
                  </td>
                  <td style={{ padding: '12px 12px' }}>
                    <span style={{ background: '#dcfce7', color: '#16a34a', borderRadius: 8, padding: '4px 10px', fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 2 }}>
                      → {a.loginTime?.split(' ').slice(3).join(' ') || '9:04 PM'}
                    </span>
                    <div style={{ fontSize: 11, color: '#9ca3af' }}>{a.loginTime?.split(' ').slice(0,3).join(' ')}</div>
                  </td>
                  <td style={{ padding: '12px 12px' }}>
                    {a.logoutTime ? (
                      <span style={{ background: '#fee2e2', color: '#ef4444', borderRadius: 8, padding: '4px 10px', fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 2 }}>
                        ← {a.logoutTime.split(' ').slice(3).join(' ')}
                      </span>
                    ) : <span style={{ color: '#9ca3af', fontSize: 12 }}>—</span>}
                    {a.logoutTime && <div style={{ fontSize: 11, color: '#9ca3af' }}>{a.logoutTime.split(' ').slice(0,3).join(' ')}</div>}
                  </td>
                  <td style={{ padding: '12px 12px' }}>
                    <span style={{ background: '#fef3c7', color: '#d97706', borderRadius: 8, padding: '4px 10px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 4, width: 'fit-content' }}>
                      🕐 0m
                    </span>
                  </td>
                  <td style={{ padding: '12px 12px' }}>
                    <span style={{ background: '#f0fdf4', color: '#16a34a', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, width: 'fit-content' }}>
                      ✓ Full Session
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, paddingTop: 12, borderTop: '1px solid #f3f4f6', fontSize: 12.5, color: '#9ca3af' }}>
          <span>Showing 1–{displayed.length} of {displayed.length} records</span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button style={{ width: 32, height: 32, border: '1px solid #e5e7eb', borderRadius: 8, background: 'white', cursor: 'pointer', fontSize: 13 }}>‹</button>
            <button style={{ width: 32, height: 32, border: 'none', borderRadius: 8, background: '#7c3aed', color: 'white', cursor: 'pointer', fontSize: 13, fontWeight: 700 }}>1</button>
            <button style={{ width: 32, height: 32, border: '1px solid #e5e7eb', borderRadius: 8, background: 'white', cursor: 'pointer', fontSize: 13 }}>›</button>
          </div>
        </div>
      </div>
    </div>
  )
}