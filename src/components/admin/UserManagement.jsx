// src/components/admin/UserManagement.jsx
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

export default function UserManagement() {
  const { users, archiveUser, restoreUser, deleteUser } = useAuth()
  const [tab, setTab] = useState('active')
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const activeUsers = users.filter(u => !u.archived && u.role !== 'admin')
  const archivedUsers = users.filter(u => u.archived)
  const students = activeUsers.filter(u => u.role === 'student')
  const organizers = activeUsers.filter(u => u.role === 'organizer')

  const base = tab === 'active' ? activeUsers : archivedUsers
  const displayed = base
    .filter(u => filter === 'all' || u.role === filter)
    .filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))

  const handleArchive = (id) => { if (window.confirm('Archive this user?')) archiveUser(id) }
  const handleRestore = (id) => restoreUser(id)
  const handleDelete = (id) => { if (window.confirm('Permanently delete this user?')) deleteUser(id) }

  return (
    <div>
      <div className="page-header">
        <div className="page-title">User Management</div>
        <div className="page-sub">Manage students, organizers, and admin accounts.</div>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Total Users', value: activeUsers.length + archivedUsers.length, cls: 'si-blue' },
          { label: 'Students', value: students.length, cls: 'si-blue' },
          { label: 'Organizers', value: organizers.length, cls: 'si-purple' },
          { label: 'Archived Users', value: archivedUsers.length, cls: 'si-gray' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-info"><div className="stat-label">{s.label}</div><div className="stat-value">{s.value}</div></div>
            <div className={`stat-icon ${s.cls}`}>
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
            </div>
          </div>
        ))}
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'active' ? 'active' : ''}`} onClick={() => { setTab('active'); setFilter('all') }}>
          👥 Active Users
        </button>
        <button className={`tab-btn ${tab === 'archived' ? 'active' : ''}`} onClick={() => setTab('archived')}>
          🗂 Archived
        </button>
      </div>

      {tab === 'active' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <div className="filter-tabs" style={{ marginBottom: 0 }}>
            {['all', 'student', 'organizer'].map(f => (
              <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                {f === 'student' ? '🎓' : f === 'organizer' ? '👤' : ''} {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <div style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-muted)' }}>👥 {displayed.length} accounts</div>
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <div className="card-title">{tab === 'active' ? 'All Users' : 'Archived Users'}</div>
          <div className="text-sm text-muted">Manage user accounts and permissions</div>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th><th>Email</th><th>Role</th><th>Department</th><th>Joined</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {displayed.map(u => (
                <tr key={u.id}>
                  <td>
                    <div className="row-name">
                      <div className="user-avatar" style={{ width: 32, height: 32, fontSize: 11, borderRadius: 8 }}>
                        {u.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                      </div>
                      <span style={{ fontWeight: 500 }}>{u.name}</span>
                    </div>
                  </td>
                  <td className="text-muted text-sm">{u.email}</td>
                  <td>
                    <span style={{
                      background: u.role === 'organizer' ? '#f3e8ff' : '#eff6ff',
                      color: u.role === 'organizer' ? '#7c3aed' : '#3b82f6',
                      borderRadius: 20, padding: '3px 10px', fontSize: 12, fontWeight: 500
                    }}>{u.role.charAt(0).toUpperCase() + u.role.slice(1)}</span>
                  </td>
                  <td className="text-muted text-sm">{u.department || '—'}</td>
                  <td className="text-sm">{u.joined}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn-icon" title="View">
                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                      </button>
                      <button className="btn-icon" title="Edit">
                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                      </button>
                      {tab === 'active' ? (
                        <button className="btn-icon" title="Archive" onClick={() => handleArchive(u.id)}>
                          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/></svg>
                        </button>
                      ) : (
                        <>
                          <button className="btn btn-outline btn-sm" onClick={() => handleRestore(u.id)}>Restore</button>
                          <button className="btn btn-danger btn-sm" onClick={() => handleDelete(u.id)}>Delete</button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {displayed.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No users found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}