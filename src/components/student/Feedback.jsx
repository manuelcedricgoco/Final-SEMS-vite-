// src/components/student/Feedback.jsx
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

const CATEGORIES = [
  { num: 1, label: 'Content Quality', key: 'content' },
  { num: 2, label: 'Organization', key: 'organization' },
  { num: 3, label: 'Speaker', key: 'speaker' },
  { num: 4, label: 'Venue', key: 'venue' },
]

const RATINGS = ['Select rating...', '5 - Excellent', '4 - Good', '3 - Average', '2 - Poor', '1 - Very Poor']

export default function Feedback() {
  const { currentUser, events, registrations } = useAuth()
  const [selectedEvent, setSelectedEvent] = useState('')
  const [ratings, setRatings] = useState({ content: '', organization: '', speaker: '', venue: '' })
  const [comments, setComments] = useState({ content: '', organization: '', speaker: '', venue: '' })
  const [submitted, setSubmitted] = useState(false)

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase()

  const myRegs = registrations.filter(r => r.studentId === currentUser.id)
  const myEventIds = myRegs.map(r => r.eventId)
  const myEvents = events.filter(e => myEventIds.includes(e.id) && e.status === 'approved')

  const handleClear = () => {
    setSelectedEvent('')
    setRatings({ content: '', organization: '', speaker: '', venue: '' })
    setComments({ content: '', organization: '', speaker: '', venue: '' })
    setSubmitted(false)
  }

  const handleSubmit = () => {
    if (!selectedEvent) { alert('Please select an event.'); return }
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    handleClear()
  }

  return (
    <div className="student-page">
      {/* Header */}
      <div style={{ background: 'white', borderRadius: 16, padding: '20px 28px', marginBottom: 24, boxShadow: '0 1px 3px rgba(0,0,0,.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#7c3aed', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 20, height: 2, background: '#7c3aed', borderRadius: 2 }} /> {today}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 40, height: 40, background: '#f5f3ff', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>💬</div>
            <div style={{ fontSize: 28, fontWeight: 900 }}>Submit Feedback</div>
          </div>
          <div style={{ fontSize: 13.5, color: '#9ca3af', marginTop: 4 }}>Share your experience about events you attended.</div>
        </div>
        <button style={{ background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: 10, padding: '8px 16px', fontSize: 13, cursor: 'pointer', fontWeight: 500 }}>🎨 Theme</button>
      </div>

      {submitted && (
        <div style={{ background: '#dcfce7', color: '#16a34a', borderRadius: 10, padding: '12px 18px', marginBottom: 16, fontWeight: 600, fontSize: 14 }}>
          ✓ Thank you! Your feedback has been submitted successfully.
        </div>
      )}

      {/* Form Card */}
      <div style={{ background: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,.05)', border: '1px solid #e5e7eb' }}>
        {/* Progress bar */}
        <div style={{ height: 4, background: 'linear-gradient(90deg,#7c3aed,#22c55e)' }} />

        <div style={{ padding: '20px 24px', borderBottom: '1px solid #f3f4f6', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, background: '#f5f3ff', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>📋</div>
          <span style={{ fontWeight: 700, fontSize: 16 }}>Event Feedback Form</span>
        </div>

        <div style={{ padding: '20px 24px' }}>
          {/* Select Event */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '.8px', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              📅 SELECT EVENT
            </div>
            <select
              className="form-input form-select"
              style={{ width: '100%', fontSize: 14, padding: '10px 14px' }}
              value={selectedEvent}
              onChange={e => setSelectedEvent(e.target.value)}
            >
              <option value="">Choose an event...</option>
              {myEvents.map(e => <option key={e.id} value={e.id}>{e.name} — {new Date(e.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</option>)}
            </select>
          </div>

          {/* Rating Categories */}
          {CATEGORIES.map(cat => (
            <div key={cat.key} className="fb-section" style={{ marginBottom: 14 }}>
              <div className="fb-section-header">
                <div className="fb-section-num">{cat.num}</div>
                <span style={{ fontWeight: 700, fontSize: 15 }}>{cat.label}</span>
              </div>
              <div className="fb-section-body">
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '.8px', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 5 }}>
                    ☆ RATING
                  </div>
                  <select
                    className="form-input form-select"
                    style={{ width: '100%', fontSize: 13.5 }}
                    value={ratings[cat.key]}
                    onChange={e => setRatings(p => ({ ...p, [cat.key]: e.target.value }))}
                  >
                    {RATINGS.map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '.8px', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 5 }}>
                    💬 COMMENT <span style={{ fontSize: 10, fontWeight: 500, textTransform: 'lowercase', color: '#b0b8c1' }}>(optional)</span>
                  </div>
                  <textarea
                    className="form-input"
                    style={{ width: '100%', minHeight: 80, fontSize: 13.5, resize: 'vertical' }}
                    placeholder={`Share your thoughts on ${cat.label}...`}
                    value={comments[cat.key]}
                    onChange={e => setComments(p => ({ ...p, [cat.key]: e.target.value }))}
                  />
                </div>
              </div>
            </div>
          ))}

          {/* Actions */}
          <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
            <button
              style={{ flex: 1, padding: '12px', border: '1px solid #e5e7eb', borderRadius: 12, background: 'white', fontSize: 15, fontWeight: 600, cursor: 'pointer', color: 'var(--text)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
              onClick={handleClear}
            >
              🔄 Clear
            </button>
            <button
              style={{ flex: 2, padding: '12px', border: 'none', borderRadius: 12, background: '#7c3aed', color: 'white', fontSize: 15, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
              onClick={handleSubmit}
            >
              📤 Submit Feedback
            </button>
          </div>

          <div style={{ textAlign: 'center', marginTop: 12, fontSize: 12.5, color: '#9ca3af', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
            ℹ Your feedback helps us improve future events.
          </div>
        </div>
      </div>
    </div>
  )
}