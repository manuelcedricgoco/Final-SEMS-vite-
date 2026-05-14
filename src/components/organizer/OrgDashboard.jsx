// src/components/organizer/OrgDashboard.jsx
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'

export default function OrgDashboard() {
  const { currentUser, events, registrations, announcements, activityLog } = useAuth()
  const navigate = useNavigate()

  const myEvents = events.filter(e => e.organizerId === currentUser.id && !e.archived)
  const upcoming = myEvents.filter(e => new Date(e.date) > new Date())
  const totalRegs = registrations.filter(r => myEvents.some(e => e.id === r.eventId)).length
  const totalAttended = myEvents.reduce((sum, e) => sum + e.attendees, 0)
  const attendanceRate = totalRegs > 0 ? Math.round((totalAttended / totalRegs) * 100) : 25

  const myAnnouncements = announcements.filter(a => a.organizerId === currentUser.id)
  const myActivity = activityLog.slice(0, 5)
  const chartData = [{ name: 'May', Events: myEvents.length, Registrations: totalRegs }]

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <div>
      <div className="page-header">
        <div className="welcome-title">{greeting}, {currentUser.firstName}! 👋</div>
        <div className="welcome-sub">Here's a quick look at your events today.</div>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 20 }}>
        {[
          { label: 'Total Events', value: myEvents.length, bar:'#3b82f6', bg:'#dbeafe' },
          { label: 'Upcoming', value: upcoming.length, bar:'#22c55e', bg:'#dcfce7' },
          { label: 'Registrations', value: totalRegs, bar:'#f59e0b', bg:'#fef3c7' },
          { label: 'Attendance Rate', value: `${attendanceRate}%`, bar:'#06b6d4', bg:'#cffafe' },
        ].map(s => (
          <div key={s.label} className="stat-card" style={{ flexDirection:'column', alignItems:'flex-start', gap:4 }}>
            <div style={{ display:'flex', width:'100%', justifyContent:'space-between' }}>
              <div style={{ fontSize:11, color:'var(--text-muted)', fontWeight:500 }}>{s.label}</div>
              <span style={{ fontSize:10, color:'#22c55e', fontWeight:600 }}>↗ Live</span>
            </div>
            <div style={{ fontSize:32, fontWeight:800, color:'var(--text)', lineHeight:1 }}>{s.value}</div>
            <div style={{ height:3, width:'100%', borderRadius:2, background:s.bg }}>
              <div style={{ height:'100%', width:'60%', borderRadius:2, background:s.bar }} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div><div className="card-title">Event Performance</div><div className="card-sub">Registrations vs Events – last 6 months</div></div>
            <select className="form-input form-select" style={{ width:140, fontSize:12, padding:'5px 10px' }}><option>Last 6 Months</option></select>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={chartData}>
              <XAxis dataKey="name" tick={{ fontSize:11 }} />
              <YAxis tick={{ fontSize:11 }} />
              <Tooltip />
              <Legend iconSize={10} wrapperStyle={{ fontSize:12 }} />
              <Line type="monotone" dataKey="Events" stroke="#4361ee" strokeWidth={2} dot={{ r:4 }} />
              <Line type="monotone" dataKey="Registrations" stroke="#22c55e" strokeWidth={2} dot={{ r:4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Recent Activity</div></div>
          {myActivity.map(a => (
            <div key={a.id} style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 0', borderBottom:'1px solid var(--border)' }}>
              <div className="user-avatar" style={{ width:30, height:30, fontSize:10, flexShrink:0 }}>{a.label.slice(0,2).toUpperCase()}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, fontWeight:500 }}>{a.label}</div>
                <div style={{ fontSize:11.5, color:'var(--text-muted)' }}>{a.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginBottom:20 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <span>📢</span><span style={{ fontWeight:700, fontSize:16 }}>Announcements</span>
            {myAnnouncements.length > 0 && <span style={{ background:'#fee2e2', color:'#dc2626', borderRadius:12, padding:'1px 7px', fontSize:11, fontWeight:700 }}>{myAnnouncements.length}</span>}
          </div>
          <div style={{ display:'flex', gap:8 }}>
            <button className="btn btn-ghost btn-sm" style={{ fontSize:12, color:'var(--primary)' }}>View all →</button>
            <button className="btn btn-primary btn-sm" style={{ fontSize:12 }}>+ Post</button>
          </div>
        </div>
        {myAnnouncements.length === 0 ? (
          <div style={{ background:'white', border:'1px dashed var(--border)', borderRadius:10, padding:24, textAlign:'center', color:'var(--text-muted)', fontSize:13 }}>No announcements yet.</div>
        ) : myAnnouncements.map(a => (
          <div key={a.id} style={{ background:'white', border:'2px solid #fef3c7', borderRadius:10, padding:16, marginBottom:8 }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
              <span style={{ fontWeight:700, fontSize:14 }}>{a.title}</span>
              {a.isPinned && <span style={{ background:'#fef3c7', color:'#d97706', borderRadius:12, padding:'1px 8px', fontSize:11 }}>📌 Pinned</span>}
              {a.department && <span style={{ background:'#eff6ff', color:'#3b82f6', borderRadius:12, padding:'1px 8px', fontSize:11 }}>Department</span>}
            </div>
            <div style={{ fontSize:12.5, color:'var(--text-muted)' }}>{a.body}</div>
            <div style={{ display:'flex', gap:12, marginTop:8, fontSize:11.5, color:'var(--text-muted)' }}>
              <span>📝 {a.createdBy}</span><span>🗓 {a.createdAt}</span>
            </div>
          </div>
        ))}
      </div>

      <div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
          <span style={{ fontWeight:700, fontSize:16 }}>Recent Events</span>
          <button className="btn btn-ghost btn-sm" style={{ fontSize:12, color:'var(--primary)' }} onClick={() => navigate('/organizer/my-events')}>View all →</button>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(260px,1fr))', gap:16 }}>
          {myEvents.slice(0,4).map(e => {
            const regs = registrations.filter(r => r.eventId === e.id).length
            const isEnded = new Date(e.date) < new Date()
            return (
              <div key={e.id} style={{ background:'white', border:`2px solid ${isEnded ? '#e2e8f0' : '#22c55e'}`, borderRadius:12, padding:16 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                  <span style={{ fontWeight:700, fontSize:15 }}>{e.name}</span>
                  <span className={`badge ${isEnded ? 'badge-gray' : 'badge-green'}`}>{isEnded ? 'Ended' : 'Approved'}</span>
                </div>
                <div style={{ fontSize:12, color:'var(--text-muted)', marginBottom:8 }}>📍 {e.venue}</div>
                <div style={{ background:'#f0fdf4', borderRadius:6, padding:'6px 10px', marginBottom:10, fontSize:13 }}>
                  📅 {new Date(e.date).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})} &nbsp; {e.time}
                </div>
                <div style={{ fontSize:12.5, color:'var(--text-muted)', marginBottom:6 }}>Registrations <strong style={{ color:'var(--text)' }}>{regs}/{e.maxAttendees}</strong></div>
                <div style={{ height:4, background:'#e2e8f0', borderRadius:2, marginBottom:14 }}>
                  <div style={{ width:`${(regs/e.maxAttendees)*100}%`, height:'100%', background:'#22c55e', borderRadius:2 }} />
                </div>
                <div style={{ display:'flex', gap:8 }}>
                  <button className="btn btn-outline btn-sm" style={{ flex:1, justifyContent:'center', fontSize:12 }} onClick={() => navigate('/organizer/my-events')}>Details</button>
                  <button className="btn-icon" onClick={() => navigate('/organizer/qr-scanner')}>
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}