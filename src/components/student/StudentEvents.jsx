// src/components/student/StudentEvents.jsx
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'

export default function StudentEvents() {
  const { currentUser, events, announcements, registrations, addRegistration, deleteRegistration } = useAuth()
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState('All')
  const [sort, setSort] = useState('Date')

  const approvedEvents = events.filter(e => e.status === 'approved' && !e.archived)
  const myRegs = registrations.filter(r => r.studentId === currentUser.id)
  const myRegEventIds = myRegs.map(r => r.eventId)
  const openEvents = approvedEvents.filter(e => !myRegEventIds.includes(e.id))
  const joinedEvents = approvedEvents.filter(e => myRegEventIds.includes(e.id))
  const myAnns = announcements

  const displayed = approvedEvents.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) || item.organizer?.toLowerCase().includes(search.toLowerCase())
    if (tab === 'Open') return matchSearch && !myRegEventIds.includes(item.id)
    if (tab === 'Joined') return matchSearch && myRegEventIds.includes(item.id)
    if (tab === 'Announcements') return false
    return matchSearch
  })

  const handleRegister = (e) => {
    addRegistration({ eventId: e.id, eventName: e.name, studentId: currentUser.id, studentName: currentUser.name, studentNo: currentUser.studentNo, email: currentUser.email })
  }

  const handleUnregister = (e) => {
    const reg = myRegs.find(r => r.eventId === e.id)
    if (reg && window.confirm('Unregister from this event?')) deleteRegistration(reg.id)
  }

  const today = new Date().toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric', year:'numeric' }).toUpperCase()

  return (
    <div className="student-page">
      {/* Header Banner */}
      <div style={{ background:'linear-gradient(135deg,#7c3aed,#4f46e5)', borderRadius:16, padding:'24px 28px', marginBottom:24, color:'white', position:'relative', overflow:'hidden' }}>
        <div style={{ fontSize:10, fontWeight:700, letterSpacing:1, opacity:.7, marginBottom:6, display:'flex', alignItems:'center', gap:6 }}>
          <div style={{ width:20, height:2, background:'white', borderRadius:2, opacity:.6 }}/>{today}
        </div>
        <div style={{ fontSize:28, fontWeight:900, marginBottom:4 }}>Browse Events</div>
        <div style={{ fontSize:13.5, opacity:.8 }}>Explore events and announcements tailored for you.</div>
        <div style={{ position:'absolute', right:20, top:16, display:'flex', gap:10 }}>
          <span style={{ background:'rgba(255,255,255,.2)', borderRadius:10, padding:'6px 14px', fontSize:12.5 }}>
            📅 {approvedEvents.length} events available
          </span>
          <span style={{ background:'rgba(255,255,255,.2)', borderRadius:10, padding:'6px 14px', fontSize:12.5 }}>
            📢 {myAnns.length} announcements
          </span>
        </div>
      </div>

      {/* Summary bar */}
      <div style={{ background:'white', borderRadius:14, padding:'16px 20px', marginBottom:16, boxShadow:'0 1px 3px rgba(0,0,0,.05)', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span>📅</span><span style={{ fontWeight:700, fontSize:15 }}>Available Events</span>
          <span style={{ width:8, height:8, borderRadius:'50%', background:'#22c55e', display:'inline-block' }}/>
        </div>
        <div style={{ display:'flex', gap:10 }}>
          <span style={{ background:'#f0fdf4', color:'#16a34a', borderRadius:20, padding:'4px 12px', fontSize:12, fontWeight:600 }}>✓ {openEvents.length} Open</span>
          <span style={{ background:'#f5f3ff', color:'#7c3aed', borderRadius:20, padding:'4px 12px', fontSize:12, fontWeight:600 }}>✓ {joinedEvents.length} Joined</span>
          <span style={{ background:'#fef3c7', color:'#d97706', borderRadius:20, padding:'4px 12px', fontSize:12, fontWeight:600 }}>📢 {myAnns.length} Announcements</span>
        </div>
      </div>

      {/* Search + Tabs */}
      <div style={{ display:'flex', gap:12, marginBottom:16, flexWrap:'wrap', alignItems:'center' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8, background:'white', borderRadius:12, padding:'8px 14px', border:'1px solid #e5e7eb', flex:1, minWidth:220 }}>
          <svg width="13" height="13" fill="none" stroke="#9ca3af" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          <input style={{ border:'none', background:'transparent', fontSize:13, outline:'none', width:'100%' }} placeholder="Search events or announcements..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="s-filter-tabs">
          {[
            { key:'All', count: approvedEvents.length },
            { key:'Open', count: openEvents.length, dot:'#22c55e' },
            { key:'Joined', count: joinedEvents.length, dot:'#7c3aed' },
            { key:'Announcements', count: myAnns.length, dot:'#f59e0b' },
          ].map(t => (
            <button key={t.key} className={`s-tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
              {t.dot && tab !== t.key && <span style={{ width:6, height:6, borderRadius:'50%', background:t.dot, display:'inline-block' }}/>}
              {t.key} {t.count}
            </button>
          ))}
        </div>
        <select style={{ border:'1px solid #e5e7eb', borderRadius:10, padding:'8px 12px', fontSize:12.5, background:'white' }} value={sort} onChange={e => setSort(e.target.value)}>
          <option>Date ↑</option><option>Date ↓</option><option>Name</option>
        </select>
      </div>

      {/* Announcements Tab */}
      {tab === 'Announcements' && (
        <div>
          {myAnns.length === 0
            ? <div style={{ background:'white', borderRadius:14, padding:40, textAlign:'center', color:'#9ca3af' }}>No announcements.</div>
            : myAnns.map((a,i) => (
              <div key={a.id} className="ann-card" style={{ borderLeftColor: ['#7c3aed','#22c55e','#f59e0b'][i%3], marginBottom:10 }}>
                <div style={{ fontWeight:700, fontSize:14, marginBottom:3 }}>{a.title}</div>
                <div style={{ fontSize:12.5, color:'#6b7280', marginBottom:8 }}>{a.body}</div>
                <div style={{ fontSize:11.5, color:'#9ca3af', display:'flex', gap:14 }}>
                  <span>🏛 {a.organizerName || 'PADC'}</span>
                  <span>👤 {a.createdBy}</span>
                  <span>🕐 {a.createdAt}</span>
                </div>
              </div>
            ))
          }
        </div>
      )}

      {/* Events Grid */}
      {tab !== 'Announcements' && (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px,1fr))', gap:16 }}>
          {displayed.map(e => {
            const joined = myRegEventIds.includes(e.id)
            const isEnded = new Date(e.date) < new Date()
            return (
              <div key={e.id} style={{ background:'white', borderRadius:14, padding:18, border:`1px solid ${joined ? '#bbf7d0' : '#e5e7eb'}`, boxShadow:'0 1px 3px rgba(0,0,0,.05)' }}>
                <div style={{ height:3, borderRadius:4, marginBottom:14, background: joined ? 'linear-gradient(90deg,#22c55e,#86efac)' : 'linear-gradient(90deg,#7c3aed,#a78bfa)' }} />
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:10 }}>
                  <div style={{ fontWeight:700, fontSize:15 }}>{e.name}</div>
                  <span style={{ background:'#f0fdf4', color:'#16a34a', borderRadius:12, padding:'2px 10px', fontSize:11, fontWeight:600, border:'1px solid #bbf7d0' }}>
                    {joined ? '✓ JOINED' : '◉ OPEN'}
                  </span>
                </div>
                <div style={{ display:'flex', flexDirection:'column', gap:5, fontSize:12.5, color:'#6b7280', marginBottom:12 }}>
                  <span>📅 {new Date(e.date).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}</span>
                  <span>🕐 {e.time} – {e.endTime || e.time}</span>
                  <span>📍 {e.venue}</span>
                  <span>👤 {e.organizer}</span>
                  <span>◇ {e.type}</span>
                </div>
                <div style={{ display:'flex', gap:8 }}>
                  {joined ? (
                    <>
                      <button className="s-joined-btn" style={{ flex:1, marginTop:0 }} onClick={() => handleUnregister(e)}>✓ Joined</button>
                      <button style={{ width:36, height:36, border:'1px solid #e5e7eb', borderRadius:10, background:'white', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>ℹ</button>
                    </>
                  ) : isEnded ? (
                    <button style={{ flex:1, padding:10, border:'1px solid #e5e7eb', borderRadius:10, background:'#f9fafb', color:'#9ca3af', cursor:'not-allowed', fontSize:13, fontWeight:600 }} disabled>Event Ended</button>
                  ) : (
                    <>
                      <button className="s-register-btn" style={{ flex:1 }} onClick={() => handleRegister(e)}>
                        <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/></svg>
                        Register
                      </button>
                      <button style={{ width:36, height:36, border:'1px solid #e5e7eb', borderRadius:10, background:'white', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }}>ℹ</button>
                    </>
                  )}
                </div>
              </div>
            )
          })}
          {displayed.length === 0 && (
            <div style={{ gridColumn:'1/-1', textAlign:'center', padding:48, color:'#9ca3af', fontSize:13 }}>No events found.</div>
          )}
        </div>
      )}
    </div>
  )
}