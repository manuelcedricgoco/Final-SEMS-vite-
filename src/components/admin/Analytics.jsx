// src/components/admin/Analytics.jsx
import { useAuth } from '../../context/AuthContext'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend,
} from 'recharts'
import { MONTHLY_EVENTS } from '../../data/mockData'

const COLORS = ['#4361ee', '#7c3aed', '#22c55e', '#f59e0b', '#ef4444', '#06b6d4']

export default function Analytics() {
  const { events, activityLog } = useAuth()

  const activeEvents = events.filter(e => !e.archived)
  const approved = activeEvents.filter(e => e.status === 'approved')
  const pending = activeEvents.filter(e => e.status === 'pending')
  const approvalRate = activeEvents.length > 0 ? Math.round((approved.length / activeEvents.length) * 100) : 0

  const typeCount = {}
  activeEvents.forEach(e => { typeCount[e.type] = (typeCount[e.type] || 0) + 1 })
  const typeData = Object.entries(typeCount).map(([name, value]) => ({ name, value }))

  const deptCount = {}
  activeEvents.forEach(e => { deptCount[e.department] = (deptCount[e.department] || 0) + 1 })
  const deptData = Object.entries(deptCount).map(([name, value]) => ({ name: name.slice(0, 14) + '…', value }))

  const statusData = [
    { name: 'Completed', value: activeEvents.filter(e => new Date(e.date) < new Date()).length, color: '#22c55e' },
    { name: 'Upcoming', value: activeEvents.filter(e => new Date(e.date) > new Date()).length, color: '#f59e0b' },
    { name: 'In Progress', value: activeEvents.filter(e => {
      const d = new Date(e.date); const now = new Date()
      return d.toDateString() === now.toDateString()
    }).length, color: '#4361ee' },
  ]

  const requiredVsGeneral = [
    { name: 'Required', value: activeEvents.filter(e => e.isRequired).length },
    { name: 'General', value: activeEvents.filter(e => !e.isRequired).length },
  ]

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Reports & Analytics</div>
        <div className="page-sub">Attendance reports, event metrics, and engagement analytics.</div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
        <div className="search-box" style={{ flex: 1 }}>
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          <input type="text" placeholder="Search events by title…" />
        </div>
        <select className="form-input form-select" style={{ width: 150 }}>
          <option>All Statuses</option>
          <option>Approved</option>
          <option>Pending</option>
        </select>
        <select className="form-input form-select" style={{ width: 180 }}>
          <option>All Departments</option>
          <option>BS Information Technology</option>
          <option>BS Operational Management</option>
        </select>
        <button className="btn btn-outline">Reset</button>
      </div>

      {/* KPI Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        {[
          { label: 'Avg Attendance', value: '0.1%', cls: 'si-blue' },
          { label: 'Avg Feedback', value: 'N/A / 5', cls: 'si-orange' },
          { label: 'Approval Rate', value: `${approvalRate}%`, cls: 'si-green' },
          { label: 'Avg Review Time', value: '0 hrs', cls: 'si-purple' },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-info"><div className="stat-label">{s.label}</div><div className="stat-value" style={{ fontSize: 22 }}>{s.value}</div></div>
            <div className={`stat-icon ${s.cls}`}>
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/></svg>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header"><div className="card-title">Monthly Event Trend</div></div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={MONTHLY_EVENTS} margin={{ left: -20 }}>
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="events" fill="#4361ee" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title">Attendance by Department</div></div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={deptData} layout="vertical" margin={{ left: 0 }}>
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={100} />
              <Tooltip />
              <Bar dataKey="value" fill="#06b6d4" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header"><div className="card-title">Event Type Distribution</div></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={typeData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value">
                  {typeData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {typeData.map((d, i) => (
                <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, fontSize: 12 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: COLORS[i % COLORS.length], flexShrink: 0 }} />
                  <span style={{ flex: 1 }}>{d.name}</span>
                  <strong>{d.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title">Event Status Breakdown</div></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" outerRadius={70} dataKey="value">
                  {statusData.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {statusData.map(d => (
                <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, fontSize: 12 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: d.color, flexShrink: 0 }} />
                  <span style={{ flex: 1 }}>{d.name}</span>
                  <strong>{d.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Required vs General */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div className="card-title">Required vs General Events</div>
          <div style={{ display: 'flex', gap: 12, fontSize: 12 }}>
            <span style={{ color: '#ef4444' }}>● Required — restricted events (is_restricted: 1)</span>
            <span style={{ color: '#22c55e' }}>● General — open/voluntary for all students</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={80}>
          <BarChart data={requiredVsGeneral} layout="vertical" margin={{ left: 10 }}>
            <XAxis type="number" tick={{ fontSize: 11 }} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={70} />
            <Tooltip />
            <Bar dataKey="value" radius={[0, 4, 4, 0]}>
              {requiredVsGeneral.map((d, i) => <Cell key={i} fill={i === 0 ? '#ef4444' : '#22c55e'} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
          <span style={{ background: '#fee2e2', color: '#dc2626', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>Required {requiredVsGeneral[0].value}</span>
          <span style={{ background: '#dcfce7', color: '#16a34a', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>General {requiredVsGeneral[1].value}</span>
        </div>
      </div>

      {/* Event Performance Table */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div>
            <div className="card-title">Event Performance</div>
            <div className="card-sub">Top events by attendance and rating</div>
          </div>
          <button className="btn btn-outline btn-sm">⬇ Download CSV</button>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
          <thead>
            <tr>
              {['Event Title', 'Status', 'Attendance', 'Rating', 'Action'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '10px 14px', borderBottom: '1px solid var(--border)', fontSize: 11, textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '.5px' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activeEvents.map(e => {
              const now = new Date()
              const d = new Date(e.date)
              const status = d > now ? 'Upcoming' : d.toDateString() === now.toDateString() ? 'In Progress' : 'Completed'
              const statusColor = status === 'Completed' ? '#22c55e' : status === 'Upcoming' ? '#f59e0b' : '#4361ee'
              return (
                <tr key={e.id}>
                  <td style={{ padding: '13px 14px', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ fontWeight: 500 }}>{e.name}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{e.department}</div>
                  </td>
                  <td style={{ padding: '13px 14px', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ background: statusColor + '22', color: statusColor, borderRadius: 6, padding: '3px 10px', fontSize: 12, fontWeight: 500 }}>{status}</span>
                  </td>
                  <td style={{ padding: '13px 14px', borderBottom: '1px solid var(--border)', fontSize: 12, color: 'var(--text-muted)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ width: 80, height: 6, background: '#e2e8f0', borderRadius: 3 }}>
                        <div style={{ width: `${e.attendees / e.maxAttendees * 100}%`, height: '100%', background: '#4361ee', borderRadius: 3 }} />
                      </div>
                      <span>0%</span>
                    </div>
                  </td>
                  <td style={{ padding: '13px 14px', borderBottom: '1px solid var(--border)', fontSize: 12, color: 'var(--text-muted)' }}>No rating</td>
                  <td style={{ padding: '13px 14px', borderBottom: '1px solid var(--border)' }}>
                    <button style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: 13, cursor: 'pointer', fontWeight: 500 }}>Insights →</button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <div className="card-header"><div className="card-title">Recent Activity</div></div>
        {activityLog.slice(0, 8).map(a => (
          <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', background: a.type === 'approved' ? '#22c55e' : '#4361ee', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{a.label}</div>
              {a.name && <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{a.name}</div>}
            </div>
            <div style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-muted)' }}>{a.time}</div>
          </div>
        ))}
      </div>
    </div>
  )
}