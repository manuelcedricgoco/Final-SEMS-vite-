// src/components/organizer/CreateEvent.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { EVENT_TYPES, DEPARTMENTS } from '../../data/mockData'

const VENUES = ['Auditorium', 'Covered Court', 'Room 101', 'Room 201', 'Room 321', 'Gymnasium', 'Library', 'Online']

export default function CreateEvent() {
  const { currentUser, addEvent } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '', description: '', type: 'Seminar', department: 'BS Information Technology',
    date: '', time: '', endTime: '', venue: '', maxAttendees: 100, isRequired: false,
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Event name is required.'
    if (!form.date) e.date = 'Date is required.'
    if (!form.time) e.time = 'Start time is required.'
    if (!form.venue.trim()) e.venue = 'Venue is required.'
    if (!form.maxAttendees || form.maxAttendees < 1) e.maxAttendees = 'Capacity must be at least 1.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return
    setSubmitting(true)
    setTimeout(() => {
      addEvent({
        ...form,
        organizer: currentUser.organization,
        organizerId: currentUser.id,
        organizerName: currentUser.name,
        maxAttendees: Number(form.maxAttendees),
      })
      setSubmitting(false)
      navigate('/organizer/my-events')
    }, 500)
  }

  const F = ({ label, required, error, children }) => (
    <div className="form-group">
      <label className="form-label">{label} {required && <span>*</span>}</label>
      {children}
      {error && <div className="form-error">{error}</div>}
    </div>
  )

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Create New Event</div>
        <div className="page-sub">Fill in the details to submit your event for approval.</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 24 }}>
        {/* Main Form */}
        <div className="card">
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 20, paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>📋 Event Details</div>

          <F label="Event Name" required error={errors.name}>
            <input className="form-input" placeholder="Enter event name" value={form.name} onChange={e => set('name', e.target.value)} />
          </F>

          <F label="Description">
            <textarea className="form-input form-textarea" placeholder="Describe the event…" value={form.description} onChange={e => set('description', e.target.value)} style={{ minHeight: 90 }} />
          </F>

          <div className="form-row">
            <F label="Event Type" required>
              <select className="form-input form-select" value={form.type} onChange={e => set('type', e.target.value)}>
                {EVENT_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </F>
            <F label="Target Department">
              <select className="form-input form-select" value={form.department} onChange={e => set('department', e.target.value)}>
                {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
              </select>
            </F>
          </div>

          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 14, marginTop: 4, paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>📅 Schedule</div>

          <div className="form-row">
            <F label="Event Date" required error={errors.date}>
              <input className="form-input" type="date" value={form.date} onChange={e => set('date', e.target.value)} min={new Date().toISOString().slice(0,10)} />
            </F>
            <F label="Venue" required error={errors.venue}>
              <select className="form-input form-select" value={form.venue} onChange={e => set('venue', e.target.value)}>
                <option value="">Select venue…</option>
                {VENUES.map(v => <option key={v}>{v}</option>)}
              </select>
            </F>
          </div>

          <div className="form-row">
            <F label="Start Time" required error={errors.time}>
              <input className="form-input" type="time" value={form.time} onChange={e => set('time', e.target.value)} />
            </F>
            <F label="End Time">
              <input className="form-input" type="time" value={form.endTime} onChange={e => set('endTime', e.target.value)} />
            </F>
          </div>

          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 14, marginTop: 4, paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>⚙ Options</div>

          <div className="form-row">
            <F label="Max Capacity" required error={errors.maxAttendees}>
              <input className="form-input" type="number" min="1" value={form.maxAttendees} onChange={e => set('maxAttendees', e.target.value)} />
            </F>
            <F label="Event Access">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 4 }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', padding: '10px 14px', border: `2px solid ${!form.isRequired ? 'var(--primary)' : 'var(--border)'}`, borderRadius: 8, transition: 'border .15s' }}>
                  <input type="radio" name="access" checked={!form.isRequired} onChange={() => set('isRequired', false)} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>🌐 General</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Open to all students</div>
                  </div>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', padding: '10px 14px', border: `2px solid ${form.isRequired ? '#ef4444' : 'var(--border)'}`, borderRadius: 8, transition: 'border .15s' }}>
                  <input type="radio" name="access" checked={form.isRequired} onChange={() => set('isRequired', true)} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>🔒 Restricted</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Required for specific dept.</div>
                  </div>
                </label>
              </div>
            </F>
          </div>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 8 }}>
            <button className="btn btn-outline" onClick={() => navigate('/organizer/my-events')}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSubmit} disabled={submitting} style={{ minWidth: 140, justifyContent: 'center' }}>
              {submitting ? '⏳ Submitting…' : '📤 Submit for Approval'}
            </button>
          </div>
        </div>

        {/* Preview sidebar */}
        <div>
          <div className="card" style={{ position: 'sticky', top: 80 }}>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 16 }}>👁 Preview</div>
            <div style={{ border: '2px solid #22c55e', borderRadius: 12, padding: 16, background: 'white' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: form.name ? 'var(--text)' : 'var(--text-muted)' }}>
                  {form.name || 'Event Name'}
                </div>
                <span className="badge badge-orange">Pending</span>
              </div>
              {form.isRequired && <span style={{ background: '#fee2e2', color: '#dc2626', borderRadius: 12, padding: '1px 8px', fontSize: 11, display: 'inline-block', marginBottom: 8 }}>🔒 Restricted</span>}
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 6 }}>
                📌 {form.type}
              </div>
              {form.department && (
                <div style={{ background: '#eff6ff', color: 'var(--primary)', borderRadius: 6, padding: '2px 8px', fontSize: 11, display: 'inline-block', marginBottom: 8 }}>🏫 {form.department}</div>
              )}
              {form.date && (
                <div style={{ background: '#f8fafc', borderRadius: 8, padding: '8px 12px', marginBottom: 10, fontSize: 13 }}>
                  <div>📅 {new Date(form.date + 'T00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>
                  {form.time && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{form.time}{form.endTime ? ` – ${form.endTime}` : ''}</div>}
                </div>
              )}
              {form.venue && <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 10 }}>📍 {form.venue}</div>}
              {form.maxAttendees && (
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                  Capacity: <strong style={{ color: 'var(--primary)' }}>{form.maxAttendees}</strong>
                </div>
              )}
            </div>

            <div style={{ marginTop: 14, background: '#fef3c7', border: '1px solid #fde68a', borderRadius: 8, padding: '10px 14px', fontSize: 12.5 }}>
              <div style={{ fontWeight: 700, color: '#d97706', marginBottom: 4 }}>ℹ Approval Required</div>
              <div style={{ color: '#92400e' }}>Your event will be reviewed by the admin before it becomes visible to students.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}