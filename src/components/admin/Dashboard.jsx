// src/components/admin/Dashboard.jsx
import { useAuth } from '../../context/AuthContext'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell,
} from 'recharts'
import { MONTHLY_EVENTS } from '../../data/mockData'

const TASK_STATUSES = [
  { label: 'To Do', color: '#3b82f6', bg: '#eff6ff', count: 2 },
  { label: 'In Progress', color: '#f59e0b', bg: '#fef3c7', count: 1 },
  { label: 'Revisions', color: '#ef4444', bg: '#fee2e2', count: 1 },
  { label: 'Completed', color: '#22c55e', bg: '#dcfce7', count: 1 },
]

export default function Dashboard() {
  const { currentUser, events, users, orgs } = useAuth()

  const activeEvents = events.filter(e => !e.archived)
  const pendingEvents = events.filter(e => e.status === 'pending' && !e.archived)
  const approvedEvents = events.filter(e => e.status === 'approved' && !e.archived)
  const archivedEvents = events.filter(e => e.archived)
  const students = users.filter(u => u.role === 'student' && !u.archived)
  const organizers = users.filter(u => u.role === 'organizer' && !u.archived)
  const activeOrgs = orgs.filter(o => o.type === 'Organization')
  const activeClubs = orgs.filter(o => o.type === 'Club')

  const workloadData = [
    { name: 'BS Info Tech', tasks: 4 },
    { name: 'BS Ops Mgmt', tasks: 2 },
    { name: 'BS Fin Mgmt', tasks: 1 },
    { name: 'Elem Edu', tasks: 0 },
  ]

  const approvalData = [
    { name: 'Approved', value: approvedEvents.length, color: '#22c55e' },
    { name: 'Pending', value: pendingEvents.length, color: '#f59e0b' },
    { name: 'Rejected', value: events.filter(e => e.status === 'rejected').length, color: '#ef4444' },
  ]

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  return (
    <div>
      <div className="page-header">
        <div className="welcome-title">{greeting}, {currentUser.firstName}! 👋</div>
        <div className="welcome-sub">Here's what's happening with your events today.</div>
      </div>

      {/* Stats Row 1 */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="stat-card">
          <div className="stat-info"><div className="stat-label">Active Students</div><div className="stat-value">{students.length}</div></div>
          <div className="stat-icon si-blue">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-info"><div className="stat-label">Active Events</div><div className="stat-value">{activeEvents.length}</div></div>
          <div className="stat-icon si-green">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-info"><div className="stat-label">Pending Events</div><div className="stat-value">{pendingEvents.length}</div></div>
          <div className="stat-icon si-orange">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-info"><div className="stat-label">Rejected Events</div><div className="stat-value">{events.filter(e => e.status === 'rejected').length}</div></div>
          <div className="stat-icon si-red">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/></svg>
          </div>
        </div>
      </div>

      {/* Stats Row 2 */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <div className="stat-card">
          <div className="stat-info"><div className="stat-label">Archived Events</div><div className="stat-value">{archivedEvents.length}</div></div>
          <div className="stat-icon si-gray">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-info"><div className="stat-label">Active Organizations</div><div className="stat-value">{activeOrgs.length}</div></div>
          <div className="stat-icon si-blue">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-info"><div className="stat-label">Active Clubs</div><div className="stat-value">{activeClubs.length}</div></div>
          <div className="stat-icon si-teal">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-info"><div className="stat-label">Pending Approvals</div><div className="stat-value">{pendingEvents.length}</div></div>
          <div className="stat-icon si-orange">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Team Workload</div>
              <div className="card-sub">Attendance distribution by department</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={workloadData} margin={{ left: -20 }}>
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="tasks" fill="#4361ee" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Task Status</div>
              <div className="card-sub">Current task overview</div>
            </div>
          </div>
          {TASK_STATUSES.map(t => (
            <div key={t.label} className="task-item">
              <div className="task-dot" style={{ background: t.color }} />
              <span style={{ fontSize: 13.5, flex: 1 }}>{t.label}</span>
              <span className="task-count" style={{ background: t.bg, color: t.color }}>{t.count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Events Over Time</div>
              <div className="card-sub">Monthly events schedule this year</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={MONTHLY_EVENTS} margin={{ left: -20 }}>
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Line type="monotone" dataKey="events" stroke="#4361ee" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Approval Status</div>
              <div className="card-sub">Total approval overview</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <ResponsiveContainer width={120} height={120}>
              <PieChart>
                <Pie data={approvalData} cx="50%" cy="50%" innerRadius={35} outerRadius={55} dataKey="value">
                  {approvalData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {approvalData.map(d => (
                <div key={d.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 50, background: d.color }} />
                  <span style={{ fontSize: 12 }}>{d.name}</span>
                  <span style={{ marginLeft: 'auto', fontSize: 12, fontWeight: 600 }}>{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Events Table */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">Recent Events</div>
            <div className="card-sub">Latest events across all departments</div>
          </div>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Event Name</th>
                <th>Organizer</th>
                <th>Venue</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {activeEvents.slice(0, 5).map(e => (
                <tr key={e.id}>
                  <td>
                    <div className="row-name">
                      <div className="row-avatar">{e.name.slice(0,2).toUpperCase()}</div>
                      <span style={{ fontWeight: 500 }}>{e.name}</span>
                    </div>
                  </td>
                  <td className="text-muted text-sm">{e.organizer}</td>
                  <td className="text-muted text-sm">{e.venue}</td>
                  <td className="text-sm">{new Date(e.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                  <td>
                    <span className={`badge ${e.status === 'approved' ? 'badge-green' : e.status === 'pending' ? 'badge-orange' : 'badge-red'}`}>
                      {e.status.charAt(0).toUpperCase() + e.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}