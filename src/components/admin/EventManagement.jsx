// src/components/admin/EventManagement.jsx
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

export default function EventManagement() {
  const { events, archiveEvent, restoreEvent, deleteEvent } = useAuth()
  const [tab, setTab] = useState('active') // 'active' | 'archived'
  const [filter, setFilter] = useState('all') // 'all' | 'approved' | 'pending' | 'rejected'
  const [search, setSearch] = useState('')

  const activeEvents = events.filter(e => !e.archived)
  const archivedEvents = events.filter(e => e.archived)

  const displayed = (tab === 'active' ? activeEvents : archivedEvents)
    .filter(e => filter === 'all' || e.status === filter)
    .filter(e => e.name.toLowerCase().includes(search.toLowerCase()) || e.organizer.toLowerCase().includes(search.toLowerCase()))

  const handleArchive = (id) => { if (window.confirm('Archive this event?')) archiveEvent(id) }
  const handleRestore = (id) => restoreEvent(id)
  const handleDelete = (id) => { if (window.confirm('Permanently delete this event?')) deleteEvent(id) }

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Event Management</div>
        <div className="page-sub">Monitor and manage all event statuses across the system.</div>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
        {[
          { label: 'Total Events', value: events.length, cls: 'si-purple' },
          { label: 'Approved Events', value: events.filter(e => e.status === 'approved').length, cls: 'si-green' },
          { label: 'Pending Events', value: events.filter(e => e.status === 'pending').length, cls: 'si-orange' },
          { label: 'Rejected Events', value: events.filter(e => e.status === 'rejected').length, cls: 'si-red' },
          { label: 'Archived Events', value: archivedEvents.length, cls: 'si-gray' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-info"><div className="stat-label">{s.label}</div><div className="stat-value">{s.value}</div></div>
            <div className={`stat-icon ${s.cls}`}>
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className={`tab-btn ${tab === 'active' ? 'active' : ''}`} onClick={() => setTab('active')}>
          📅 Active Events
        </button>
        <button className={`tab-btn ${tab === 'archived' ? 'active' : ''}`} onClick={() => setTab('archived')}>
          🗂 Archived {archivedEvents.length > 0 && <span style={{ background: '#4361ee', color: 'white', borderRadius: '10px', padding: '1px 7px', fontSize: 11, marginLeft: 4 }}>{archivedEvents.length}</span>}
        </button>
      </div>

      {tab === 'active' && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <div className="filter-tabs" style={{ marginBottom: 0 }}>
              {['all', 'approved', 'pending', 'rejected'].map(f => (
                <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                  {f === 'approved' && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />}
                  {f === 'pending' && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }} />}
                  {f === 'rejected' && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#ef4444', display: 'inline-block' }} />}
                  {f.charAt(0).toUpperCase() + f.slice(1)} Events
                </button>
              ))}
            </div>
            <div style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>📊 {displayed.length} results</div>
          </div>
          <div className="card">
            <div className="card-header">
              <div className="card-title">All Events</div>
              <div className="text-sm text-muted">Sorted by most recent</div>
            </div>
            <div className="table-wrapper">
              <table>
                <thead><tr><th>Event Name</th><th>Organizer</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {displayed.map(e => (
                    <tr key={e.id}>
                      <td><div className="row-name"><div className="row-avatar">{e.name.slice(0,2).toUpperCase()}</div><span style={{ fontWeight: 500 }}>{e.name}</span></div></td>
                      <td className="text-muted text-sm">{e.organizer}</td>
                      <td className="text-sm">{new Date(e.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                      <td><span className={`badge ${e.status === 'approved' ? 'badge-green' : e.status === 'pending' ? 'badge-orange' : 'badge-red'}`}>{e.status.charAt(0).toUpperCase() + e.status.slice(1)}</span></td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button className="btn-icon" title="View">
                            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                          </button>
                          <button className="btn-icon" title="Archive" onClick={() => handleArchive(e.id)}>
                            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>
                          </button>
                          <button className="btn-icon" title="Delete" onClick={() => handleDelete(e.id)} style={{ color: 'var(--danger)' }}>
                            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6M9 6V4h6v2"/></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {displayed.length === 0 && (
                    <tr><td colSpan={5} style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No events found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {tab === 'archived' && (
        <div className="card">
          <div className="card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/></svg>
              <div className="card-title">Archived Events</div>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>🗂 {archivedEvents.length} archived</div>
          </div>
          {archivedEvents.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🗂</div>
              <div className="empty-title">No Archived Events</div>
              <div className="empty-sub">Archived events will appear here.</div>
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
              <thead><tr><th style={{ textAlign:'left',padding:'10px 14px',borderBottom:'1px solid var(--border)',fontSize:11,textTransform:'uppercase',color:'var(--text-muted)',letterSpacing:'.5px' }}>Event Name</th><th style={{ textAlign:'left',padding:'10px 14px',borderBottom:'1px solid var(--border)',fontSize:11,textTransform:'uppercase',color:'var(--text-muted)' }}>Organizer</th><th style={{ textAlign:'left',padding:'10px 14px',borderBottom:'1px solid var(--border)',fontSize:11,textTransform:'uppercase',color:'var(--text-muted)' }}>Original Date</th><th style={{ textAlign:'left',padding:'10px 14px',borderBottom:'1px solid var(--border)',fontSize:11,textTransform:'uppercase',color:'var(--text-muted)' }}>Archived On</th><th style={{ textAlign:'left',padding:'10px 14px',borderBottom:'1px solid var(--border)',fontSize:11,textTransform:'uppercase',color:'var(--text-muted)' }}>By</th><th style={{ textAlign:'left',padding:'10px 14px',borderBottom:'1px solid var(--border)',fontSize:11,textTransform:'uppercase',color:'var(--text-muted)' }}>Actions</th></tr></thead>
              <tbody>
                {archivedEvents.map(e => (
                  <tr key={e.id}>
                    <td style={{ padding:'13px 14px',borderBottom:'1px solid var(--border)' }}>
                      <div style={{ display:'flex',alignItems:'center',gap:10 }}>
                        <div style={{ width:32,height:32,borderRadius:8,background:'#f1f5f9',display:'flex',alignItems:'center',justifyContent:'center',fontSize:11,fontWeight:700,color:'var(--text-muted)' }}>{e.name.slice(0,2).toUpperCase()}</div>
                        <div>
                          <div style={{ fontWeight:500 }}>{e.name}</div>
                          <div style={{ fontSize:11,color:'var(--text-muted)' }}>{e.description?.slice(0,20)}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding:'13px 14px',borderBottom:'1px solid var(--border)',color:'var(--text-muted)',fontSize:13 }}>{e.organizer}</td>
                    <td style={{ padding:'13px 14px',borderBottom:'1px solid var(--border)',fontSize:13 }}>{new Date(e.date).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</td>
                    <td style={{ padding:'13px 14px',borderBottom:'1px solid var(--border)',fontSize:13 }}>
                      <span style={{ background:'var(--primary-light)',color:'var(--primary)',borderRadius:6,padding:'3px 8px',fontSize:12 }}>📅 {e.archivedOn || e.date}</span>
                    </td>
                    <td style={{ padding:'13px 14px',borderBottom:'1px solid var(--border)',fontSize:13,color:'var(--text-muted)' }}>You</td>
                    <td style={{ padding:'13px 14px',borderBottom:'1px solid var(--border)' }}>
                      <div style={{ display:'flex',gap:6 }}>
                        <button className="btn btn-outline btn-sm" onClick={() => handleRestore(e.id)}>↩ Restore</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(e.id)}>🗑 Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  )
}