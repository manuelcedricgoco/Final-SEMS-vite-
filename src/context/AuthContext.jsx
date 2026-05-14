// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { DEMO_USERS, INITIAL_EVENTS, INITIAL_ORGS, INITIAL_REGISTRATIONS, INITIAL_ATTENDANCE, INITIAL_ANNOUNCEMENTS } from '../data/mockData'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [users, setUsers] = useState(DEMO_USERS)
  const [events, setEvents] = useState(INITIAL_EVENTS)
  const [orgs, setOrgs] = useState(INITIAL_ORGS)
  const [registrations, setRegistrations] = useState(INITIAL_REGISTRATIONS)
  const [announcements, setAnnouncements] = useState(INITIAL_ANNOUNCEMENTS)
  const [attendance, setAttendance] = useState(INITIAL_ATTENDANCE)
  const [activityLog, setActivityLog] = useState([
    { id: 1, type: 'approved', label: 'Event approved', name: 'div', time: '5h ago' },
    { id: 2, type: 'created', label: 'Event Created', name: 'vdfgfd', time: '5h ago' },
    { id: 3, type: 'approved', label: 'Event approved', name: 'sdfg', time: 'Just now' },
    { id: 4, type: 'approved', label: 'Event approved', name: 'lgldg', time: 'Just now' },
    { id: 5, type: 'approved', label: 'Event approved', name: 'ldg', time: 'Just now' },
  ])
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }, [])

  /* ── Auth ─────────────────────────────────── */
  const login = useCallback((email, password) => {
    const user = users.find(u => u.email === email && u.password === password)
    if (user) { setCurrentUser(user); return { success: true, role: user.role } }
    return { success: false }
  }, [users])

  const logout = useCallback(() => setCurrentUser(null), [])

  /* ── Event helpers ────────────────────────── */
  const addEvent = useCallback((eventData) => {
    const newEvent = {
      ...eventData,
      id: Date.now(),
      status: 'pending',
      archived: false,
      attendees: 0,
      registeredStudents: [],
      createdAt: new Date().toISOString().slice(0, 10),
    }
    setEvents(prev => [newEvent, ...prev])
    setActivityLog(prev => [{ id: Date.now(), type: 'created', label: 'Event Created', name: eventData.name, time: 'Just now' }, ...prev])
    return newEvent
  }, [])

  const updateEventStatus = useCallback((id, status) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, status } : e))
    setActivityLog(prev => [{ id: Date.now(), type: status, label: `Event ${status}`, name: '', time: 'Just now' }, ...prev])
  }, [])

  const archiveEvent = useCallback((id) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, archived: true, archivedOn: new Date().toISOString().slice(0,10) } : e))
  }, [])

  const restoreEvent = useCallback((id) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, archived: false, archivedOn: null } : e))
  }, [])

  const deleteEvent = useCallback((id) => {
    setEvents(prev => prev.filter(e => e.id !== id))
  }, [])

  const addAnnouncement = useCallback((data) => {
    const newAnnouncement = {
      ...data,
      id: Date.now(),
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    }
    setAnnouncements(prev => [newAnnouncement, ...prev])
  }, [])

  const deleteAnnouncement = useCallback((id) => {
    setAnnouncements(prev => prev.filter(a => a.id !== id))
  }, [])

  const addAttendance = useCallback((record) => {
    const newAttendance = {
      ...record,
      id: Date.now(),
      loginTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      logoutTime: null,
    }
    setAttendance(prev => [newAttendance, ...prev])
  }, [])

  const addRegistration = useCallback((registration) => {
    const newRegistration = {
      ...registration,
      id: Date.now(),
      registeredAt: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      status: 'Pending',
    }
    setRegistrations(prev => [newRegistration, ...prev])
    setEvents(prev => prev.map(e => e.id === registration.eventId ? {
      ...e,
      attendees: e.attendees + 1,
      registeredStudents: [...(e.registeredStudents || []), registration.studentId],
    } : e))
  }, [])

  const deleteRegistration = useCallback((id) => {
    const reg = registrations.find(r => r.id === id)
    if (reg) {
      setEvents(prev => prev.map(e => e.id === reg.eventId ? {
        ...e,
        attendees: Math.max(0, e.attendees - 1),
        registeredStudents: (e.registeredStudents || []).filter(uid => uid !== reg.studentId),
      } : e))
    }
    setRegistrations(prev => prev.filter(r => r.id !== id))
  }, [registrations])

  const updateAttendance = useCallback((id, data) => {
    setAttendance(prev => prev.map(a => a.id === id ? { ...a, ...data } : a))
  }, [])

  const registerForEvent = useCallback((eventId, userId) => {
    setEvents(prev => prev.map(e => {
      if (e.id === eventId && !e.registeredStudents.includes(userId)) {
        return { ...e, attendees: e.attendees + 1, registeredStudents: [...e.registeredStudents, userId] }
      }
      return e
    }))
  }, [])

  const unregisterFromEvent = useCallback((eventId, userId) => {
    setEvents(prev => prev.map(e => {
      if (e.id === eventId && e.registeredStudents.includes(userId)) {
        return { ...e, attendees: e.attendees - 1, registeredStudents: e.registeredStudents.filter(id => id !== userId) }
      }
      return e
    }))
  }, [])

  /* ── User helpers ─────────────────────────── */
  const updateUser = useCallback((id, data) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...data } : u))
    if (currentUser?.id === id) setCurrentUser(prev => ({ ...prev, ...data }))
  }, [currentUser])

  const archiveUser = useCallback((id) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, archived: true } : u))
  }, [])

  const restoreUser = useCallback((id) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, archived: false } : u))
  }, [])

  const deleteUser = useCallback((id) => {
    setUsers(prev => prev.filter(u => u.id !== id))
  }, [])

  /* ── Org helpers ──────────────────────────── */
  const addOrg = useCallback((data) => {
    setOrgs(prev => [...prev, { ...data, id: Date.now(), members: 0, events: 0 }])
  }, [])

  const updateOrg = useCallback((id, data) => {
    setOrgs(prev => prev.map(o => o.id === id ? { ...o, ...data } : o))
  }, [])

  const deleteOrg = useCallback((id) => {
    setOrgs(prev => prev.filter(o => o.id !== id))
  }, [])

  return (
    <AuthContext.Provider value={{
      currentUser, login, logout,
      users, updateUser, archiveUser, restoreUser, deleteUser,
      events, addEvent, updateEventStatus, archiveEvent, restoreEvent, deleteEvent,
      registrations, addRegistration, deleteRegistration,
      announcements, addAnnouncement, deleteAnnouncement,
      attendance, addAttendance, updateAttendance,
      registerForEvent, unregisterFromEvent,
      orgs, addOrg, updateOrg, deleteOrg,
      activityLog,
      theme, toggleTheme,
      theme, toggleTheme,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)