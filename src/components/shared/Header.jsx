// src/components/shared/Header.jsx
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const ROUTE_LABELS = {
  '/admin/dashboard': ['Admin', 'Dashboard'],
  '/admin/events': ['Admin', 'Events'],
  '/admin/approvals': ['Admin', 'Approvals'],
  '/admin/users': ['Admin', 'Users'],
  '/admin/organizations': ['Admin', 'Organizations & Clubs'],
  '/admin/analytics': ['Admin', 'Reports & Analytics'],
  '/admin/settings': ['Admin', 'Account Settings'],
  '/organizer/dashboard': ['Organizer', 'Dashboard'],
  '/organizer/create-event': ['Organizer', 'Create Event'],
  '/organizer/my-events': ['Organizer', 'My Events'],
  '/organizer/registrations': ['Organizer', 'Registrations'],
  '/organizer/attendance': ['Organizer', 'Attendance'],
  '/organizer/analytics': ['Organizer', 'Analytics'],
  '/organizer/settings': ['Organizer', 'Account Settings'],
  '/student/dashboard': ['Student', 'Dashboard'],
  '/student/events': ['Student', 'Browse Events'],
  '/student/attendance-history': ['Student', 'Attendance History'],
  '/student/feedback': ['Student', 'Feedback'],
  '/student/my-qr': ['Student', 'My QR Code'],
  '/student/settings': ['Student', 'Account Settings'],
}

const SEARCH_PLACEHOLDERS = {
  '/admin/events': 'Search events…',
  '/admin/users': 'Search users…',
  '/admin/organizations': 'Search orgs or clubs…',
  '/admin/analytics': 'Search events…',
}

export default function Header() {
  const { currentUser } = useAuth()
  const location = useLocation()
  const [search, setSearch] = useState('')

  if (!currentUser) return null

  const crumbs = ROUTE_LABELS[location.pathname] || ['Admin', 'Dashboard']
  const placeholder = SEARCH_PLACEHOLDERS[location.pathname] || 'Search…'
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  const initials = currentUser.name.split(' ').map(n => n[0]).slice(0, 2).join('')

  return (
    <header className="header">
      <div>
        <div className="breadcrumb">
          <span className="crumb">{crumbs[0]}</span>
          <span className="sep">›</span>
          <span className="crumb active">{crumbs[1]}</span>
        </div>
        <div className="header-date">{today}</div>
      </div>
      <div className="header-right">
        <div className="search-box">
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
          </svg>
          <input
            type="text" placeholder={placeholder}
            value={search} onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="user-info">
          <div style={{ textAlign: 'right' }}>
            <div className="user-name">{currentUser.name}</div>
            <div className="user-role" style={{ textTransform: 'capitalize' }}>{currentUser.role}</div>
          </div>
          <div className="user-avatar">{initials}</div>
        </div>
      </div>
    </header>
  )
}