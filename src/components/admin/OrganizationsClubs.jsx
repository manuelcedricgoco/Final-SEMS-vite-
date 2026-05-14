// src/components/admin/OrganizationsClubs.jsx
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

export default function OrganizationsClubs() {
  const { orgs, addOrg, updateOrg, deleteOrg } = useAuth()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editOrg, setEditOrg] = useState(null)
  const [form, setForm] = useState({ name: '', type: 'Organization' })

  const displayed = orgs
    .filter(o => filter === 'all' || o.type === filter)
    .filter(o => o.name.toLowerCase().includes(search.toLowerCase()))

  const orgCount = orgs.filter(o => o.type === 'Organization').length
  const clubCount = orgs.filter(o => o.type === 'Club').length

  const handleOpenAdd = () => { setForm({ name: '', type: 'Organization' }); setEditOrg(null); setShowModal(true) }
  const handleEdit = (org) => { setForm({ name: org.name, type: org.type }); setEditOrg(org); setShowModal(true) }
  const handleDelete = (id) => { if (window.confirm('Delete this organization/club?')) deleteOrg(id) }
  const handleSave = () => {
    if (!form.name.trim()) return
    if (editOrg) updateOrg(editOrg.id, { name: form.name, type: form.type })
    else addOrg({ name: form.name, type: form.type })
    setShowModal(false)
  }

  const ORG_COLORS = {
    'Junior Financial Managers Society': '#7c3aed',
    'Junior Operations Executive Society': '#4361ee',
    'Library Student Council': '#22c55e',
    'Programmers Animators Developers Clan': '#f59e0b',
    'Supreme Students Government': '#ef4444',
    'Youth Mentors Organization': '#06b6d4',
  }

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div className="page-title">Organizations & Clubs</div>
          <div className="page-sub">Manage recognized organizations and student clubs across the campus.</div>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>
          Add New
        </button>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', maxWidth: 600 }}>
        {[
          { label: 'Total', value: orgs.length, cls: 'si-blue' },
          { label: 'Organizations', value: orgCount, cls: 'si-purple' },
          { label: 'Clubs', value: clubCount, cls: 'si-teal' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-info"><div className="stat-label">{s.label}</div><div className="stat-value">{s.value}</div></div>
            <div className={`stat-icon ${s.cls}`}>
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <div className="filter-tabs" style={{ marginBottom: 0 }}>
          {['all', 'Organizations', 'Clubs'].map(f => (
            <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f === 'Organizations' ? '🏛' : f === 'Clubs' ? '👥' : ''} {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <div style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-muted)' }}>📊 {displayed.length} results</div>
      </div>

      <div className="org-grid">
        {displayed.map(org => {
          const bg = ORG_COLORS[org.name] || '#4361ee'
          return (
            <div key={org.id} className="org-card">
              <div className="org-card-banner" style={{ background: bg + '22' }}>
                <div style={{ fontSize: 28, opacity: .6 }}>{org.type === 'Organization' ? '🏛' : '👥'}</div>
                <div className="org-type-badge" style={{ color: org.type === 'Organization' ? '#7c3aed' : '#06b6d4' }}>
                  {org.type === 'Organization' ? '🏛' : '👥'} {org.type}
                </div>
              </div>
              <div className="org-card-body">
                <div className="org-card-name">{org.name}</div>
                <div className="org-card-stats">
                  <div className="org-stat">
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                    <span>Members</span><strong>{org.members}</strong>
                  </div>
                  <div className="org-stat">
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
                    <span>Events</span><strong>{org.events}</strong>
                  </div>
                </div>
                <div className="org-card-actions">
                  <button className="btn btn-outline btn-sm" onClick={() => handleEdit(org)}>
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    Edit
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(org.id)}>
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/></svg>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Modal */}
      {showModal && (
        <div style={{ position:'fixed',inset:0,background:'rgba(0,0,0,.4)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:1000 }}>
          <div style={{ background:'white',borderRadius:12,padding:32,width:420,boxShadow:'0 20px 40px rgba(0,0,0,.15)' }}>
            <div style={{ fontSize:17,fontWeight:700,marginBottom:20 }}>{editOrg ? 'Edit Organization/Club' : 'Add New Organization/Club'}</div>
            <div className="form-group">
              <label className="form-label">Name <span>*</span></label>
              <input className="form-input" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Organization or club name" />
            </div>
            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="form-input form-select" value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}>
                <option value="Organization">Organization</option>
                <option value="Club">Club</option>
              </select>
            </div>
            <div className="form-actions">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>{editOrg ? 'Save Changes' : 'Add'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}