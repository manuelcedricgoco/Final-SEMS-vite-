// src/components/admin/Approvals.jsx
import { useAuth } from '../../context/AuthContext'

export default function Approvals() {
  const { events, updateEventStatus } = useAuth()

  const pending = events.filter(e => e.status === 'pending' && !e.archived)
  const approved = events.filter(e => e.status === 'approved')
  const rejected = events.filter(e => e.status === 'rejected')

  const handleApprove = (id) => updateEventStatus(id, 'approved')
  const handleReject = (id) => { if (window.confirm('Reject this event?')) updateEventStatus(id, 'rejected') }

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Event Approvals</div>
        <div className="page-sub">{pending.length > 0 ? `${pending.length} event(s) awaiting approval` : 'No events awaiting approval'}</div>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Total Events', value: events.length, cls: 'si-purple' },
          { label: 'Approved Events', value: approved.length, cls: 'si-green' },
          { label: 'Rejected Events', value: rejected.length, cls: 'si-red' },
          { label: 'Pending Count', value: pending.length, cls: 'si-orange' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-info"><div className="stat-label">{s.label}</div><div className="stat-value">{s.value}</div></div>
            <div className={`stat-icon ${s.cls}`}>
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
            </div>
          </div>
        ))}
      </div>

      {pending.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-icon">✅</div>
            <div className="empty-title">All Caught Up!</div>
            <div className="empty-sub">No pending event approvals at the moment.</div>
          </div>
        </div>
      ) : (
        <div>
          {pending.map(e => (
            <div key={e.id} className="approval-card">
              <div className="approval-header">
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{e.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 2 }}>{e.organizer} • {e.type}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                    📅 {new Date(e.date).toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric', year:'numeric' })} &nbsp;•&nbsp; 📍 {e.venue} &nbsp;•&nbsp; 🏫 {e.department}
                  </div>
                </div>
                <span className="badge badge-orange">Pending</span>
              </div>
              {e.description && <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 14 }}>{e.description}</p>}
              <div className="approval-actions">
                <button className="btn btn-success btn-sm" onClick={() => handleApprove(e.id)}>✓ Approve</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleReject(e.id)}>✕ Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}