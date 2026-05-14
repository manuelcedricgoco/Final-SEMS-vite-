// src/components/shared/Sidebar.jsx
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const ICONS = {
  dashboard: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  ),
  events: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
    </svg>
  ),
  approvals: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
    </svg>
  ),
  users: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
    </svg>
  ),
  orgs: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/>
    </svg>
  ),
  analytics: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/>
    </svg>
  ),
  settings: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
    </svg>
  ),
  create: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/>
    </svg>
  ),
  logout: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
    </svg>
  ),
  moon: (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
    </svg>
  ),
}

const NAV = {
  admin: [
    { label: 'OVERVIEW', items: [{ key: 'dashboard', label: 'Dashboard', path: '/admin/dashboard', icon: 'dashboard' }] },
    { label: 'MANAGEMENT', items: [
      { key: 'events', label: 'Events', path: '/admin/events', icon: 'events' },
      { key: 'approvals', label: 'Approvals', path: '/admin/approvals', icon: 'approvals' },
      { key: 'users', label: 'Users', path: '/admin/users', icon: 'users' },
      { key: 'organizations', label: 'Organizations & Clubs', path: '/admin/organizations', icon: 'orgs' },
    ]},
    { label: 'INSIGHTS', items: [{ key: 'analytics', label: 'Analytics', path: '/admin/analytics', icon: 'analytics' }] },
  ],
  organizer: [
    { label: 'OVERVIEW', items: [{ key: 'dashboard', label: 'Dashboard', path: '/organizer/dashboard', icon: 'dashboard' }] },
    { label: 'EVENTS', items: [
      { key: 'create-event', label: 'Create Event', path: '/organizer/create-event', icon: 'create' },
      { key: 'my-events', label: 'My Events', path: '/organizer/my-events', icon: 'events' },
      { key: 'registrations', label: 'Registrations', path: '/organizer/registrations', icon: 'users' },
      { key: 'attendance', label: 'Attendance', path: '/organizer/attendance', icon: 'analytics' },
      { key: 'analytics', label: 'Analytics', path: '/organizer/analytics', icon: 'orgs' },
    ]},
  ],
  student: [
    { label: 'OVERVIEW', items: [{ key: 'dashboard', label: 'Dashboard', path: '/student/dashboard', icon: 'dashboard' }] },
    { label: 'EVENTS', items: [
      { key: 'events', label: 'Browse Events', path: '/student/events', icon: 'events' },
      { key: 'attendance-history', label: 'Attendance History', path: '/student/attendance-history', icon: 'analytics' },
      { key: 'feedback', label: 'Feedback', path: '/student/feedback', icon: 'approvals' },
      { key: 'my-qr', label: 'My QR Code', path: '/student/my-qr', icon: 'orgs' },
    ]},
  ],
}

export default function Sidebar() {
  const { currentUser, logout, theme, toggleTheme } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  if (!currentUser) return null

  const sections = NAV[currentUser.role] || []
  const basePath = `/${currentUser.role}/`
  const settingsPath = `/${currentUser.role}/settings`

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">SEMS</div>
        <div>
          <div className="logo-text">SEMS</div>
          <div className="logo-sub">{currentUser.role === 'admin' ? 'Admin Panel' : currentUser.role === 'organizer' ? 'Organizer Panel' : 'Student Portal'}</div>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
        {sections.map(section => (
          <div key={section.label} className="sidebar-section">
            <div className="sidebar-section-label">{section.label}</div>
            {section.items.map(item => (
              <div
                key={item.key}
                className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                onClick={() => navigate(item.path)}
              >
                {ICONS[item.icon]}
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="sidebar-bottom">
        <div
          className={`nav-item ${location.pathname === settingsPath ? 'active' : ''}`}
          onClick={() => navigate(settingsPath)}
        >
          {ICONS.settings}
          <span>Settings</span>
        </div>
        <div
          className="nav-item"
          onClick={toggleTheme}
          style={{ color: theme === 'dark' ? 'var(--primary)' : 'var(--text-muted)' }}
        >
          {ICONS.moon}
          <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
        </div>
        <div className="nav-item logout" onClick={() => { logout(); navigate('/login') }}>
          {ICONS.logout}
          <span>Logout</span>
        </div>
      </div>
    </aside>
  )
}