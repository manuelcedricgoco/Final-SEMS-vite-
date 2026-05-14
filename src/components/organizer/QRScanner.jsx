// src/components/organizer/QRScanner.jsx
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

export default function QRScanner() {
  const { currentUser, events, registrations, addAttendance, users } = useAuth()
  const [filter, setFilter] = useState('All')
  const [scanModal, setScanModal] = useState(null) // event
  const [manualId, setManualId] = useState('')
  const [scanResult, setScanResult] = useState(null)
  const [scanning, setScanning] = useState(false)

  const myEvents = events.filter(e => e.organizerId === currentUser.id && e.status === 'approved')
  const now = new Date()

  const getEventStatus = (e) => {
    const d = new Date(e.date)
    if (d.toDateString() === now.toDateString()) return 'Ongoing'
    if (d > now) return 'Upcoming'
    return 'Ended'
  }

  const filtered = myEvents.filter(e => {
    const s = getEventStatus(e)
    return filter === 'All' || s === filter
  })

  const getScannedCount = (eventId) => {
    const regs = registrations.filter(r => r.eventId === eventId && r.status !== 'Absent' && r.status !== 'Pending')
    return regs.length
  }

  const handleManualScan = (e) => {
    if (!manualId.trim()) return
    const student = users.find(u => u.studentNo === manualId.trim() || u.email === manualId.trim())
    if (!student) { setScanResult({ success: false, msg: 'Student not found.' }); return }
    const reg = registrations.find(r => r.eventId === scanModal.id && r.studentId === student.id)
    if (!reg) { setScanResult({ success: false, msg: 'Student not registered for this event.' }); return }
    addAttendance({ eventId: scanModal.id, eventName: scanModal.name, studentId: student.id, studentName: student.name, studentNo: student.studentNo, status: 'PRESENT', department: student.department, yearLevel: student.yearLevel, section: student.section })
    setScanResult({ success: true, msg: `✓ ${student.name} marked PRESENT.` })
    setManualId('')
  }

  const handleSimulateQR = () => {
    setScanning(true)
    setTimeout(() => {
      setScanning(false)
      setScanResult({ success: true, msg: '✓ QR Scanned! Noel Aguilar marked PRESENT.' })
    }, 1500)
  }

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <div className="page-title">Event Attendance Scanner</div>
          <div className="page-sub">Scan student QR codes or enter IDs manually to record attendance.</div>
        </div>
        <span style={{ background: '#dcfce7', color: '#16a34a', borderRadius: 20, padding: '5px 12px', fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#16a34a', display: 'inline-block' }} />
          {myEvents.length} approved events available
        </span>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs" style={{ marginBottom: 20 }}>
        {['All', 'Ongoing', 'Upcoming', 'Ended'].map(f => (
          <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f === 'Ongoing' && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />}
            {f === 'Upcoming' && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }} />}
            {f === 'Ended' && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#94a3b8', display: 'inline-block' }} />}
            {f}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {filtered.map(e => {
          const st = getEventStatus(e)
          const scanned = getScannedCount(e.id)
          const isEnded = st === 'Ended'
          return (
            <div key={e.id} style={{ background: 'white', border: `2px solid ${st === 'Ongoing' ? '#22c55e' : '#e2e8f0'}`, borderRadius: 12, padding: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontWeight: 700, fontSize: 15 }}>{e.name}</span>
                <span style={{ background: st === 'Ongoing' ? '#dcfce7' : st === 'Upcoming' ? '#fef3c7' : '#f1f5f9', color: st === 'Ongoing' ? '#16a34a' : st === 'Upcoming' ? '#d97706' : '#64748b', borderRadius: 12, padding: '2px 10px', fontSize: 12, fontWeight: 600 }}>
                  {st === 'Ongoing' ? '● ' : '○ '}{st}
                </span>
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 10 }}>📍 {e.venue}</div>
              <div style={{ background: '#f8fafc', borderRadius: 8, padding: '8px 12px', marginBottom: 10, fontSize: 13 }}>
                📅 {new Date(e.date).toLocaleDateString('en-US', { month:'long', day:'numeric', year:'numeric' })} &nbsp; {e.time}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
                <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Scanned today</span>
                <span style={{ marginLeft: 'auto', fontWeight: 700, fontSize: 16 }}>{scanned}</span>
              </div>
              <div style={{ height: 4, background: '#e2e8f0', borderRadius: 2, marginBottom: 14 }}>
                <div style={{ width: `${(scanned / (e.maxAttendees || 10)) * 100}%`, height: '100%', background: '#22c55e', borderRadius: 2 }} />
              </div>
              {isEnded ? (
                <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', color: 'var(--text-muted)', fontSize: 13 }} disabled>
                  🗂 Event has ended
                </button>
              ) : (
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-success" style={{ flex: 1, justifyContent: 'center', fontSize: 13 }} onClick={() => { setScanModal(e); setScanResult(null); setManualId('') }}>
                    📷 Scan QR
                  </button>
                  <button className="btn btn-outline" style={{ flex: 1, justifyContent: 'center', fontSize: 13 }} onClick={() => { setScanModal(e); setScanResult(null); setManualId('') }}>
                    ⌨ Manual
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Scan Modal */}
      {scanModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', borderRadius: 14, padding: 30, width: 440, boxShadow: '0 20px 60px rgba(0,0,0,.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>Scan Attendance</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{scanModal.name} · {scanModal.venue}</div>
              </div>
              <button className="btn-icon" onClick={() => setScanModal(null)}>✕</button>
            </div>

            {scanResult && (
              <div style={{ background: scanResult.success ? '#dcfce7' : '#fee2e2', color: scanResult.success ? '#16a34a' : '#dc2626', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13, fontWeight: 500 }}>
                {scanResult.msg}
              </div>
            )}

            {/* QR Simulate */}
            <div style={{ border: '2px dashed var(--border)', borderRadius: 12, padding: 24, textAlign: 'center', marginBottom: 16 }}>
              {scanning ? (
                <div style={{ color: 'var(--primary)', fontSize: 14 }}>⏳ Scanning...</div>
              ) : (
                <>
                  <div style={{ fontSize: 36, marginBottom: 8 }}>📷</div>
                  <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginBottom: 12 }}>Click to simulate QR scan</div>
                  <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleSimulateQR}>
                    📷 Scan QR Code
                  </button>
                </>
              )}
            </div>

            <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--text-muted)', marginBottom: 12 }}>— or enter manually —</div>

            <div style={{ display: 'flex', gap: 8 }}>
              <input
                className="form-input" placeholder="Student No. or Email"
                value={manualId} onChange={e => setManualId(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleManualScan()}
                style={{ flex: 1 }}
              />
              <button className="btn btn-primary" onClick={handleManualScan}>Check In</button>
            </div>

            <div style={{ marginTop: 16, fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>
              Try: 24-1-05568 (Noel) or 24-1-05569 (Trisha)
            </div>
          </div>
        </div>
      )}
    </div>
  )
}