// src/components/student/StudentDashboard.jsx
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function StudentDashboard() {
  const { currentUser, events, registrations, attendance, announcements, addRegistration } = useAuth()
  const navigate = useNavigate()

  const approvedEvents = events.filter(e => e.status === 'approved' && !e.archived)
  const myRegs = registrations.filter(r => r.studentId === currentUser.id)
  const myRegEventIds = myRegs.map(r => r.eventId)
  const myAtt = attendance.filter(a => a.studentId === currentUser.id)
  const attended = myAtt.filter(a => a.status === 'PRESENT').length
  const attRate = myRegs.length > 0 ? Math.round((attended / myRegs.length) * 100) : 50

  const today = new Date()
  const thisWeek = approvedEvents.filter(e => {
    const d = new Date(e.date)
    const diff = (d - today) / (1000 * 60 * 60 * 24)
    return diff >= 0 && diff <= 7
  })

  const allAnns = [...announcements].sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt))
  const annColors = ['#7c3aed', '#22c55e', '#f59e0b', '#3b82f6']
  const dateStr = today.toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric', year:'numeric' }).toUpperCase()
  const myRegisteredEvents = approvedEvents.filter(e => myRegEventIds.includes(e.id))

  const handleJoin = (e) => {
    if (myRegEventIds.includes(e.id)) return
    addRegistration({ eventId: e.id, eventName: e.name, studentId: currentUser.id, studentName: currentUser.name, studentNo: currentUser.studentNo, email: currentUser.email })
  }

  return (
    <div className="student-page">
      {/* Header */}
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:24 }}>
        <div>
          <div className="s-date-label"><div className="s-date-bar"/>{dateStr}</div>
          <div className="s-page-title">Hello, {currentUser.firstName} 👋</div>
          <div className="s-page-sub">Here's your activity overview for this semester.</div>
        </div>
        <button style={{ background:'white', border:'1px solid #e5e7eb', borderRadius:10, padding:'8px 12px', cursor:'pointer', fontSize:13, color:'#6b7280' }}>🌙</button>
      </div>

      {/* KPI Cards */}
      <div className="s-kpi-grid">
        {[
          { label:'REGISTERED', value: myRegs.length, sub:'Total events', color:'#7c3aed', bar:'linear-gradient(90deg,#7c3aed,#a78bfa)' },
          { label:'THIS WEEK', value: thisWeek.length, sub:'Upcoming events', color:'#f59e0b', bar:'linear-gradient(90deg,#f59e0b,#fcd34d)' },
          { label:'ATTENDANCE', value:`${attRate}%`, sub:'Overall rate', color:'#22c55e', bar:'linear-gradient(90deg,#22c55e,#86efac)' },
          { label:'FEEDBACK', value: 0, sub:'Submitted', color:'#3b82f6', bar:'linear-gradient(90deg,#3b82f6,#93c5fd)' },
        ].map(k => (
          <div key={k.label} className="s-kpi-card" style={{ borderTopColor: k.color }}>
            <div className="s-kpi-live"><div className="s-kpi-dot"/>Live</div>
            <div className="s-kpi-label">{k.label}</div>
            <div className="s-kpi-value" style={{ color: k.color }}>{k.value}</div>
            <div className="s-kpi-sub">{k.sub}</div>
            <div className="s-kpi-bar" style={{ background: k.bar, opacity:.3 }} />
          </div>
        ))}
      </div>

      {/* Announcements */}
      <div style={{ marginBottom:24 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <span style={{ fontSize:16 }}>📢</span>
            <span style={{ fontWeight:700, fontSize:17 }}>Announcements</span>
            <span style={{ background:'#7c3aed', color:'white', borderRadius:'50%', width:22, height:22, display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:700 }}>{allAnns.length}</span>
          </div>
          <button style={{ background:'none', border:'none', color:'#7c3aed', fontSize:13, fontWeight:600, cursor:'pointer' }}>View all →</button>
        </div>
        {allAnns.slice(0,3).map((a,i) => (
          <div key={a.id} className="ann-card" style={{ borderLeftColor: annColors[i % annColors.length] }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
              <div>
                <div style={{ fontWeight:700, fontSize:14, marginBottom:3 }}>{a.isPinned && <span style={{ marginRight:6 }}>📌</span>}{a.title}</div>
                <div style={{ fontSize:12.5, color:'#6b7280', marginBottom:8 }}>{a.body}</div>
                <div style={{ display:'flex', gap:14, fontSize:11.5, color:'#9ca3af' }}>
                  <span>🏛 {a.organizerName || 'Programmers Animators Developers Clan'}</span>
                  <span>👤 {a.createdBy || 'Khay Goco'}</span>
                  <span>🕐 {a.createdAt}</span>
                </div>
              </div>
              <span style={{ background: a.department === 'All Departments' ? '#dcfce7' : '#eff6ff', color: a.department === 'All Departments' ? '#16a34a' : '#4361ee', borderRadius:12, padding:'2px 10px', fontSize:11, fontWeight:600, whiteSpace:'nowrap', marginLeft:12 }}>
                {a.department === 'All Departments' ? 'School-wide' : 'Department'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Upcoming Events + Attendance */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 280px', gap:20, marginBottom:24 }}>
        <div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <span>📅</span><span style={{ fontWeight:700, fontSize:16 }}>Upcoming Events</span>
            </div>
            <button style={{ background:'none', border:'none', color:'#7c3aed', fontSize:13, fontWeight:600, cursor:'pointer' }} onClick={() => navigate('/student/events')}>View all →</button>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
            {approvedEvents.slice(0,4).map(e => {
              const joined = myRegEventIds.includes(e.id)
              return (
                <div key={e.id} className="s-event-card">
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                    <span style={{ background: e.isRequired ? '#fef3c7' : '#f5f3ff', color: e.isRequired ? '#d97706' : '#7c3aed', borderRadius:12, padding:'2px 10px', fontSize:11, fontWeight:600 }}>
                      {e.isRequired ? '🔒 Required' : '👤 Open'}
                    </span>
                    <span style={{ background:'#f0fdf4', color:'#16a34a', borderRadius:12, padding:'2px 8px', fontSize:11, fontWeight:600 }}>Today</span>
                  </div>
                  <div style={{ fontWeight:700, fontSize:15, margin:'8px 0 6px' }}>{e.name}</div>
                  <div style={{ fontSize:12, color:'#9ca3af', display:'flex', flexDirection:'column', gap:3, marginBottom:4 }}>
                    <span>📅 {new Date(e.date).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})} · {e.time}</span>
                    <span>📍 {e.venue}</span>
                    <span>👤 {e.organizer}</span>
                  </div>
                  {joined
                    ? <div className="s-joined-btn">✓ Joined</div>
                    : <button className="s-join-btn" onClick={() => handleJoin(e)}>+ Join Event</button>
                  }
                </div>
              )
            })}
          </div>
        </div>

        {/* Attendance Widget */}
        <div>
          <div style={{ fontWeight:700, fontSize:16, marginBottom:12 }}>🕐 Attendance</div>
          <div style={{ background:'white', borderRadius:14, padding:20, boxShadow:'0 1px 3px rgba(0,0,0,.05)' }}>
            <div style={{ textAlign:'center', marginBottom:16 }}>
              <svg width="120" height="120" viewBox="0 0 120 120" style={{ display:'block', margin:'0 auto' }}>
                <circle cx="60" cy="60" r="45" fill="none" stroke="#e5e7eb" strokeWidth="12"/>
                <circle cx="60" cy="60" r="45" fill="none" stroke="#7c3aed" strokeWidth="12"
                  strokeDasharray={`${attRate * 2.827} ${(100-attRate) * 2.827}`}
                  strokeDashoffset="70.686" strokeLinecap="round"/>
                <text x="60" y="56" textAnchor="middle" fontSize="18" fontWeight="900" fill="#1e293b">{attRate}%</text>
                <text x="60" y="72" textAnchor="middle" fontSize="10" fill="#9ca3af">RATE</text>
              </svg>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
              {[
                { label:'TOTAL', value: myRegs.length, color:'#7c3aed', bg:'#f5f3ff' },
                { label:'ATTENDED', value: attended, color:'#16a34a', bg:'#f0fdf4' },
                { label:'ABSENT', value: myAtt.filter(a=>a.status==='ABSENT').length, color:'#ef4444', bg:'#fef2f2' },
                { label:'UPCOMING', value: thisWeek.length, color:'#f59e0b', bg:'#fffbeb' },
              ].map(s => (
                <div key={s.label} style={{ background:s.bg, borderRadius:10, padding:'10px 12px', textAlign:'center' }}>
                  <div style={{ fontSize:22, fontWeight:900, color:s.color }}>{s.value}</div>
                  <div style={{ fontSize:10, color:s.color, fontWeight:700, letterSpacing:'.5px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* My Registered Events */}
      <div style={{ background:'white', borderRadius:14, padding:20, boxShadow:'0 1px 3px rgba(0,0,0,.05)', marginBottom:20 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14 }}>
          <span>📋</span><span style={{ fontWeight:700, fontSize:16 }}>My Registered Events</span>
        </div>
        <div style={{ display:'flex', gap:10, marginBottom:12 }}>
          <div style={{ flex:1, display:'flex', alignItems:'center', gap:8, background:'#f9fafb', borderRadius:10, padding:'8px 14px', border:'1px solid #e5e7eb' }}>
            <svg width="13" height="13" fill="none" stroke="#9ca3af" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input style={{ border:'none', background:'transparent', fontSize:13, outline:'none', width:'100%' }} placeholder="Search events, venues, organizers..." />
          </div>
          <select style={{ border:'1px solid #e5e7eb', borderRadius:10, padding:'8px 12px', fontSize:12.5, background:'white' }}><option>All Statuses</option></select>
          <select style={{ border:'1px solid #e5e7eb', borderRadius:10, padding:'8px 12px', fontSize:12.5, background:'white' }}><option>All Types</option></select>
        </div>
        <div style={{ fontSize:12.5, color:'#9ca3af', marginBottom:10 }}>
          Showing <strong style={{ color:'var(--text)' }}>{myRegisteredEvents.length}</strong> of {myRegisteredEvents.length} events
          <span style={{ float:'right' }}>Click row for details</span>
        </div>
        {myRegisteredEvents.length === 0 ? (
          <div style={{ textAlign:'center', padding:32, color:'#9ca3af', fontSize:13 }}>
            No registered events yet.{' '}
            <button style={{ background:'none', border:'none', color:'#7c3aed', cursor:'pointer', fontWeight:600 }} onClick={() => navigate('/student/events')}>Browse events →</button>
          </div>
        ) : myRegisteredEvents.map(e => {
          const now = new Date(), d = new Date(e.date)
          const isEnded = d < now
          const isOngoing = d.toDateString() === now.toDateString()
          const statusLabel = isEnded ? 'Attended' : isOngoing ? 'Ongoing' : 'Upcoming'
          const statusColor = isEnded ? '#16a34a' : isOngoing ? '#f59e0b' : '#3b82f6'
          const statusBg = isEnded ? '#f0fdf4' : isOngoing ? '#fffbeb' : '#eff6ff'
          return (
            <div key={e.id} style={{ display:'flex', alignItems:'center', padding:'12px 10px', borderRadius:10, cursor:'pointer', borderBottom:'1px solid #f3f4f6' }}>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, fontSize:14 }}>{e.name}</div>
                <div style={{ fontSize:12, color:'#9ca3af', display:'flex', gap:12, marginTop:2 }}>
                  <span>◇ {e.type}</span><span>📍 {e.venue}</span><span>👤 {e.organizer}</span>
                </div>
              </div>
              <div style={{ textAlign:'right', marginRight:16 }}>
                <div style={{ fontSize:13, fontWeight:600 }}>{new Date(e.date).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</div>
                <div style={{ fontSize:12, color:'#9ca3af' }}>{e.time}</div>
              </div>
              <span style={{ background:statusBg, color:statusColor, borderRadius:20, padding:'4px 12px', fontSize:12, fontWeight:600 }}>
                {isEnded ? '✓' : isOngoing ? '⚡' : ''} {statusLabel}
              </span>
            </div>
          )
        })}
      </div>

      {/* Attendance History */}
      <div style={{ background:'white', borderRadius:14, padding:20, boxShadow:'0 1px 3px rgba(0,0,0,.05)' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <span>🕐</span><span style={{ fontWeight:700, fontSize:16 }}>Attendance History</span>
          </div>
          <span style={{ background:'#f0fdf4', color:'#16a34a', borderRadius:20, padding:'3px 10px', fontSize:12, fontWeight:600 }}>✓ {myAtt.length} record{myAtt.length !== 1 ? 's' : ''}</span>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:8, background:'#f9fafb', borderRadius:10, padding:'8px 14px', border:'1px solid #e5e7eb', marginBottom:12 }}>
          <svg width="13" height="13" fill="none" stroke="#9ca3af" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          <input style={{ border:'none', background:'transparent', fontSize:13, outline:'none', width:'100%' }} placeholder="Search attendance history..." />
        </div>
        {myAtt.length === 0 ? (
          <div style={{ textAlign:'center', padding:24, color:'#9ca3af', fontSize:13 }}>No attendance records yet.</div>
        ) : (
          <table style={{ width:'100%', borderCollapse:'collapse', fontSize:13 }}>
            <thead>
              <tr>
                {['Event','Type','Venue','Date','Check-in','Check-out','Duration'].map(h => (
                  <th key={h} style={{ textAlign:'left', padding:'8px 12px', fontSize:11, color:'#9ca3af', fontWeight:600, textTransform:'uppercase', borderBottom:'1px solid #f3f4f6' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {myAtt.map(a => (
                <tr key={a.id}>
                  <td style={{ padding:'10px 12px', borderBottom:'1px solid #f9fafb' }}>
                    <div style={{ fontWeight:600 }}>{a.eventName}</div>
                    <div style={{ fontSize:11.5, color:'#9ca3af' }}>{a.department}</div>
                  </td>
                  <td style={{ padding:'10px 12px', borderBottom:'1px solid #f9fafb' }}>
                    <span style={{ background:'#f5f3ff', color:'#7c3aed', borderRadius:12, padding:'2px 8px', fontSize:11, fontWeight:600 }}>Seminar</span>
                  </td>
                  <td style={{ padding:'10px 12px', borderBottom:'1px solid #f9fafb', color:'#6b7280', fontSize:12.5 }}>{a.eventName === 'PADCCV' ? 'Covered Court' : 'Auditorium'}</td>
                  <td style={{ padding:'10px 12px', borderBottom:'1px solid #f9fafb', fontSize:12.5 }}>
                    {a.loginTime?.split(' ').slice(0,3).join(' ')}<br/>
                    <span style={{ color:'#9ca3af', fontSize:11 }}>{a.loginTime?.split(' ').slice(3).join(' ')}</span>
                  </td>
                  <td style={{ padding:'10px 12px', borderBottom:'1px solid #f9fafb' }}>
                    <span style={{ background:'#dcfce7', color:'#16a34a', borderRadius:8, padding:'3px 8px', fontSize:12, display:'flex', alignItems:'center', gap:4, width:'fit-content' }}>
                      → {a.loginTime?.split(' ').slice(3).join(' ')}
                    </span>
                  </td>
                  <td style={{ padding:'10px 12px', borderBottom:'1px solid #f9fafb' }}>
                    {a.logoutTime
                      ? <span style={{ background:'#fee2e2', color:'#ef4444', borderRadius:8, padding:'3px 8px', fontSize:12, display:'flex', alignItems:'center', gap:4, width:'fit-content' }}>← {a.logoutTime.split(' ').slice(3).join(' ')}</span>
                      : <span style={{ color:'#9ca3af', fontSize:12 }}>—</span>
                    }
                  </td>
                  <td style={{ padding:'10px 12px', borderBottom:'1px solid #f9fafb' }}>
                    <span style={{ background:'#fef3c7', color:'#d97706', borderRadius:8, padding:'3px 8px', fontSize:12 }}>🕐 0m</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}