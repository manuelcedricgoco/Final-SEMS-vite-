// src/components/organizer/Registrations.jsx
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

export default function Registrations() {
  const { currentUser, events, registrations, deleteRegistration } = useAuth()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All Status')

  const myEvents = events.filter(e => e.organizerId === currentUser.id)
  const myRegs = registrations.filter(r => myEvents.some(e => e.id === r.eventId))

  const confirmed = myRegs.filter(r => r.status === 'Confirmed').length
  const pending = myRegs.filter(r => r.status === 'Pending').length
  const absent = myRegs.filter(r => r.status === 'Absent').length

  const displayed = myRegs.filter(r => {
    const matchSearch = search === '' || r.studentName.toLowerCase().includes(search.toLowerCase()) || r.email.toLowerCase().includes(search.toLowerCase()) || r.qrValue.toLowerCase().includes(search.toLowerCase()) || r.eventName.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'All Status' || r.status === statusFilter
    return matchSearch && matchStatus
  })

  const getBadge = (status) => {
    if (status === 'Confirmed') return 'badge-green'
    if (status === 'Pending') return 'badge-orange'
    return 'badge-red'
  }

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Student Registrations</div>
        <div className="page-sub">View and manage all student sign-ups for your events.</div>
      </div>

      {/* Summary Badges */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'CONFIRMED', value: confirmed, color: '#22c55e', bg: '#dcfce7' },
          { label: 'PENDING', value: pending, color: '#f59e0b', bg: '#fef3c7' },
          { label: 'ABSENT', value: absent, color: '#ef4444', bg: '#fee2e2' },
          { label: 'TOTAL', value: myRegs.length, color: '#4361ee', bg: '#eff6ff' },
        ].map(s => (
          <div key={s.label} style={{ background: s.bg, borderRadius: 10, padding: '10px 18px', textAlign: 'center', minWidth: 80 }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 10, color: s.color, fontWeight: 600, letterSpacing: '.5px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Search + Filter */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <div className="search-box" style={{ flex: 1 }}>
          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          <input type="text" placeholder="Search by name, email, QR value or event..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="form-input form-select" style={{ width: 150 }} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option>All Status</option>
          <option>Confirmed</option>
          <option>Pending</option>
          <option>Absent</option>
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
                <th>Email</th>
                <th>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                    QR Value
                  </span>
                </th>
                <th>Registered</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {displayed.map(r => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 600, color: 'var(--primary)' }}>{r.eventName}</td>
                  <td>
                    <div className="row-name">
                      <div className="user-avatar" style={{ width: 32, height: 32, fontSize: 11, borderRadius: 8 }}>
                        {r.studentName.split(' ').map(n => n[0]).slice(0,2).join('')}
                      </div>
                      <div>
                        <div style={{ fontWeight: 500, fontSize: 13.5 }}>{r.studentName}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{r.studentNo}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-muted text-sm">{r.email}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ background: '#f3e8ff', color: '#7c3aed', borderRadius: 6, padding: '3px 8px', fontSize: 12, fontWeight: 600 }}>{r.qrValue}</span>
                      <button className="btn-icon" title="Copy" style={{ padding: 4 }}>
                        <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
                      </button>
                    </div>
                  </td>
                  <td className="text-sm">{r.registeredAt}</td>
                  <td><span className={`badge ${getBadge(r.status)}`}>{r.status}</span></td>
                  <td>
                    <button className="btn-icon" style={{ color: 'var(--danger)' }} onClick={() => { if (window.confirm('Remove registration?')) deleteRegistration(r.id) }}>
                      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg>
                    </button>
                  </td>
                </tr>
              ))}
              {displayed.length === 0 && (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No registrations found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '10px 16px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-muted)' }}>
          <span>Showing {displayed.length} of {myRegs.length} records</span>
          <span>Last updated: May 12, 2026 2:13 PM</span>
        </div>
      </div>
    </div>
  )
}