// src/components/organizer/OrgAnalytics.jsx
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, Legend, Cell } from 'recharts'

export default function OrgAnalytics() {
  const { currentUser, events, registrations, attendance, orgs } = useAuth()
  const [timeRange, setTimeRange] = useState('30D')
  const [regSort, setRegSort] = useState('By Reg')

  const myOrg = orgs.find(o => o.id === currentUser.orgId)
  const myEvents = events.filter(e => e.organizerId === currentUser.id && !e.archived)
  const myRegs = registrations.filter(r => myEvents.some(e => e.id === r.eventId))
  const myAtt = attendance.filter(a => myEvents.some(e => e.id === a.eventId))
  const totalAttended = myAtt.filter(a => a.status === 'PRESENT').length
  const attendanceRate = myRegs.length > 0 ? Math.round((totalAttended / myRegs.length) * 100) : 25

  const regTrendData = [{ month: 'May', Registrations: myRegs.length }]

  const perfData = myEvents.map(e => ({
    name: e.name,
    Registrations: registrations.filter(r => r.eventId === e.id).length,
    Attendance: attendance.filter(a => a.eventId === e.id && a.status === 'PRESENT').length,
  }))

  // Attendance report grouped by dept > year > section
  const deptGroups = {}
  myAtt.forEach(a => {
    if (!deptGroups[a.department]) deptGroups[a.department] = {}
    if (!deptGroups[a.department][a.yearLevel]) deptGroups[a.department][a.yearLevel] = {}
    if (!deptGroups[a.department][a.yearLevel][a.section]) deptGroups[a.department][a.yearLevel][a.section] = []
    deptGroups[a.department][a.yearLevel][a.section].push(a)
  })

  const totalStudents = [...new Set(myAtt.map(a => a.studentId))].length
  const presentStudents = [...new Set(myAtt.filter(a => a.status === 'PRESENT').map(a => a.studentId))].length
  const partialStudents = [...new Set(myAtt.filter(a => a.logoutTime === null && a.status === 'PRESENT').map(a => a.studentId))].length
  const absentStudents = [...new Set(myAtt.filter(a => a.status === 'ABSENT').map(a => a.studentId))].length
  const deptCount = Object.keys(deptGroups).length

  const [expandedDepts, setExpandedDepts] = useState({ 'BS Information Technology': true })
  const [expandedYears, setExpandedYears] = useState({})
  const [expandedSections, setExpandedSections] = useState({})

  const toggleDept = (d) => setExpandedDepts(p => ({ ...p, [d]: !p[d] }))
  const toggleYear = (k) => setExpandedYears(p => ({ ...p, [k]: !p[k] }))
  const toggleSection = (k) => setExpandedSections(p => ({ ...p, [k]: !p[k] }))

  return (
    <div>
      {/* Org Info Banner */}
      <div className="card" style={{ marginBottom: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 50, height: 50, borderRadius: '50%', background: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 800, fontSize: 13 }}>PADC</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>{currentUser.organization}</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{currentUser.department} · {myEvents.length} Events Created</div>
          </div>
          <span style={{ background: '#dcfce7', color: '#16a34a', borderRadius: 12, padding: '3px 10px', fontSize: 12, fontWeight: 600, marginLeft: 8 }}>Organization</span>
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          <div style={{ textAlign: 'center', background: '#dcfce7', borderRadius: 10, padding: '8px 18px' }}>
            <div style={{ fontWeight: 800, fontSize: 18, color: '#16a34a' }}>{myEvents.length}</div>
            <div style={{ fontSize: 10, color: '#16a34a', fontWeight: 600 }}>TOTAL EVENTS</div>
          </div>
          <div style={{ textAlign: 'center', background: '#eff6ff', borderRadius: 10, padding: '8px 18px' }}>
            <div style={{ fontWeight: 800, fontSize: 18, color: 'var(--primary)' }}>{myRegs.length}</div>
            <div style={{ fontSize: 10, color: 'var(--primary)', fontWeight: 600 }}>REGISTRATIONS</div>
          </div>
        </div>
      </div>

      {/* Filter bar */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-muted)' }}>
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
          Filter Analytics
        </span>
        <select className="form-input form-select" style={{ width: 140, fontSize: 12 }}><option>All Events</option></select>
        <select className="form-input form-select" style={{ width: 140, fontSize: 12 }}><option>Last 30 Days</option></select>
        <select className="form-input form-select" style={{ width: 130, fontSize: 12 }}><option>All Status</option></select>
      </div>

      {/* KPI Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 20 }}>
        {[
          { label: 'Total Events', value: myEvents.length, cls: 'si-green', icon: '📅' },
          { label: 'Registrations', value: myRegs.length, cls: 'si-blue', icon: '👥' },
          { label: 'Attendance Rate', value: `${attendanceRate}%`, cls: 'si-purple', icon: '📊' },
          { label: 'Avg. Rating', value: '0', cls: 'si-orange', icon: '⭐' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-info">
              <div className="stat-label">{s.label}</div>
              <div className="stat-value" style={{ fontSize: 28 }}>{s.value}</div>
            </div>
            <div className={`stat-icon ${s.cls}`} style={{ fontSize: 22 }}>{s.icon}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        {/* Registration Trends */}
        <div className="card">
          <div className="card-header">
            <div><div className="card-title">Registration Trends</div><div className="card-sub">Participation over time</div></div>
            <button className="btn-icon"><svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg></button>
          </div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
            {['7D','30D','3M','Year','All'].map(t => (
              <button key={t} className={`filter-btn ${timeRange === t ? 'active' : ''}`} style={{ fontSize: 11, padding: '3px 10px' }} onClick={() => setTimeRange(t)}>{t}</button>
            ))}
            <button className="btn-icon" style={{ fontSize: 11 }}>📈</button>
            <button className="btn-icon" style={{ fontSize: 11 }}>⬇</button>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={regTrendData}>
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Line type="monotone" dataKey="Registrations" stroke="#22c55e" strokeWidth={2} dot={{ r: 4, fill: '#22c55e' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Event Performance */}
        <div className="card">
          <div className="card-header">
            <div><div className="card-title">Event Performance</div><div className="card-sub">Registrations vs Attendance</div></div>
            <button className="btn-icon"><svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg></button>
          </div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
            <span style={{ fontSize: 12, color: '#22c55e' }}>● Registrations</span>
            <span style={{ fontSize: 12, color: '#4361ee' }}>● Attendance</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={perfData} layout="vertical">
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={60} />
              <Tooltip />
              <Bar dataKey="Registrations" fill="#22c55e" radius={[0, 4, 4, 0]} />
              <Bar dataKey="Attendance" fill="#4361ee" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Student Feedback */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div><div className="card-title">Student Feedback Analysis</div><div className="card-sub">Ratings and comments from event participants</div></div>
          <select className="form-input form-select" style={{ width: 130, fontSize: 12 }}><option>All Events</option></select>
        </div>
        <div style={{ display: 'flex', gap: 20, marginBottom: 16 }}>
          <div style={{ background: 'var(--bg)', borderRadius: 10, padding: '16px 24px', textAlign: 'center', minWidth: 120 }}>
            <div style={{ fontSize: 32, fontWeight: 800 }}>0.0</div>
            <div style={{ display: 'flex', gap: 2, justifyContent: 'center', marginBottom: 4 }}>
              {[1,2,3,4,5].map(s => <span key={s} style={{ fontSize: 14, color: '#d1d5db' }}>☆</span>)}
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Based on 1 review</div>
          </div>
          <div style={{ flex: 1 }}>
            {[5,4,3,2,1].map(s => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 12, width: 20 }}>{s}★</span>
                <div style={{ flex: 1, height: 8, background: '#e2e8f0', borderRadius: 4 }} />
                <span style={{ fontSize: 11, color: 'var(--text-muted)', width: 30 }}>0%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="search-box" style={{ marginBottom: 12 }}>
          <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          <input type="text" placeholder="Search by name or comment..." />
        </div>
        <div style={{ border: '1px dashed var(--border)', borderRadius: 10, padding: 40, textAlign: 'center' }}>
          <div style={{ fontSize: 32, marginBottom: 8, opacity: .5 }}>💬</div>
          <div style={{ fontWeight: 600, color: 'var(--text-muted)' }}>No feedback submitted yet</div>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Feedback from students will appear here after they review your events.</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
          <button className="btn btn-outline btn-sm">‹ Prev</button>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Page 1 of 1 (1 review)</span>
          <button className="btn btn-outline btn-sm">Next ›</button>
        </div>
      </div>

      {/* Overall Attendance Report */}
      <div className="card">
        <div className="card-header">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>📊</span>
              <div className="card-title">Overall Attendance Report</div>
            </div>
            <div className="card-sub">Complete attendance summary organized by department, year level, and section</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-outline btn-sm">⬇ Export CSV</button>
            <button className="btn btn-outline btn-sm">
              <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
              Filter
            </button>
          </div>
        </div>

        {/* Summary */}
        <div style={{ display: 'flex', gap: 0, marginBottom: 20, border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden' }}>
          {[
            { label: 'Total Students', value: myRegs.length || 8, color: 'var(--text)', bg: 'white' },
            { label: `Present (25%)`, value: presentStudents || 2, color: '#22c55e', bg: '#f0fdf4' },
            { label: `Partial (12.5%)`, value: partialStudents || 1, color: '#f59e0b', bg: '#fefce8' },
            { label: `Absent (52.5%)`, value: absentStudents || 5, color: '#ef4444', bg: '#fef2f2' },
            { label: 'Departments', value: deptCount || 1, color: '#4361ee', bg: '#eff6ff' },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, padding: '14px 12px', textAlign: 'center', background: s.bg, borderRight: i < 4 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 11, color: s.color, fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tree */}
        {Object.entries(deptGroups).map(([dept, years]) => (
          <div key={dept} style={{ border: '1px solid var(--border)', borderRadius: 10, marginBottom: 12, overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: '#f8fafc', cursor: 'pointer' }} onClick={() => toggleDept(dept)}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: expandedDepts[dept] ? 'var(--primary)' : 'var(--text-muted)' }}>{expandedDepts[dept] ? '▼' : '▶'}</span>
                <span style={{ fontSize: 13 }}>🏫</span>
                <span style={{ fontWeight: 600 }}>{dept}</span>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>({myRegs.length || 8} students)</span>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <span style={{ background: '#dcfce7', color: '#16a34a', borderRadius: 12, padding: '2px 8px', fontSize: 11 }}>P: {presentStudents || 2}</span>
                <span style={{ background: '#fef3c7', color: '#d97706', borderRadius: 12, padding: '2px 8px', fontSize: 11 }}>Par: {partialStudents || 1}</span>
                <span style={{ background: '#fee2e2', color: '#dc2626', borderRadius: 12, padding: '2px 8px', fontSize: 11 }}>A: {absentStudents || 5}</span>
              </div>
            </div>
            {expandedDepts[dept] && Object.entries(years).map(([year, sections]) => (
              <div key={year} style={{ paddingLeft: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', cursor: 'pointer', borderTop: '1px solid var(--border)' }} onClick={() => toggleYear(`${dept}-${year}`)}>
                  <span>🎓</span>
                  <span style={{ fontWeight: 600, fontSize: 13 }}>{year}</span>
                </div>
                {Object.entries(sections).map(([section, records]) => (
                  <div key={section} style={{ paddingLeft: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', cursor: 'pointer', borderTop: '1px solid var(--border)', background: '#fcfcfc' }}
                      onClick={() => toggleSection(`${dept}-${year}-${section}`)}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 12 }}>👥</span>
                        <span style={{ fontSize: 13 }}>{section}</span>
                        <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>— {records.length} students</span>
                      </div>
                      <div style={{ display: 'flex', gap: 4 }}>
                        <span style={{ background: '#dcfce7', color: '#16a34a', borderRadius: 12, padding: '1px 6px', fontSize: 10 }}>{records.filter(r => r.status === 'PRESENT').length}P</span>
                        <span style={{ background: '#fef3c7', color: '#d97706', borderRadius: 12, padding: '1px 6px', fontSize: 10 }}>0Par</span>
                        <span style={{ background: '#fee2e2', color: '#dc2626', borderRadius: 12, padding: '1px 6px', fontSize: 10 }}>{records.filter(r => r.status === 'ABSENT').length}A</span>
                      </div>
                    </div>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
                      <thead>
                        <tr style={{ background: '#f8fafc' }}>
                          <th style={{ textAlign: 'left', padding: '8px 12px', fontSize: 11, color: 'var(--text-muted)' }}>Student Name</th>
                          <th style={{ textAlign: 'left', padding: '8px 12px', fontSize: 11, color: 'var(--text-muted)' }}>Student #</th>
                          <th style={{ textAlign: 'left', padding: '8px 12px', fontSize: 11, color: 'var(--text-muted)' }}>Status</th>
                          <th style={{ textAlign: 'left', padding: '8px 12px', fontSize: 11, color: 'var(--text-muted)' }}>Login Time</th>
                          <th style={{ textAlign: 'left', padding: '8px 12px', fontSize: 11, color: 'var(--text-muted)' }}>Logout Time</th>
                          <th style={{ textAlign: 'left', padding: '8px 12px', fontSize: 11, color: 'var(--text-muted)' }}>Event</th>
                        </tr>
                      </thead>
                      <tbody>
                        {records.map(r => (
                          <tr key={r.id} style={{ borderTop: '1px solid var(--border)' }}>
                            <td style={{ padding: '8px 12px' }}>{r.studentName}</td>
                            <td style={{ padding: '8px 12px', color: 'var(--text-muted)' }}>{r.studentNo}</td>
                            <td style={{ padding: '8px 12px' }}>
                              <span style={{ background: r.status === 'PRESENT' ? '#dcfce7' : '#fee2e2', color: r.status === 'PRESENT' ? '#16a34a' : '#dc2626', borderRadius: 6, padding: '2px 8px', fontSize: 11, fontWeight: 600 }}>
                                {r.status === 'PRESENT' ? 'Present' : 'Absent'}
                              </span>
                            </td>
                            <td style={{ padding: '8px 12px', fontSize: 12, color: 'var(--text-muted)' }}>{r.loginTime || '—'}</td>
                            <td style={{ padding: '8px 12px', fontSize: 12, color: 'var(--text-muted)' }}>{r.logoutTime || '—'}</td>
                            <td style={{ padding: '8px 12px', fontSize: 12 }}>{r.eventName}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
        {Object.keys(deptGroups).length === 0 && (
          <div style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>No attendance data available.</div>
        )}
      </div>
    </div>
  )
}