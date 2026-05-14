// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Layout from './components/shared/Layout'
import Dashboard from './components/admin/Dashboard'
import EventManagement from './components/admin/EventManagement'
import Approvals from './components/admin/Approvals'
import UserManagement from './components/admin/UserManagement'
import OrganizationsClubs from './components/admin/OrganizationsClubs'
import Analytics from './components/admin/Analytics'
import Settings from './components/admin/Settings'
import OrgDashboard from './components/organizer/OrgDashboard'
import CreateEvent from './components/organizer/CreateEvent'
import MyEvents from './components/organizer/MyEvents'
import OrgAnalytics from './components/organizer/OrgAnalytics'
import OrgSettings from './components/organizer/OrgSettings'
import QRScanner from './components/organizer/QRScanner'
import Registrations from './components/organizer/Registrations'
import Attendance from './components/organizer/Attendance'
import StudentDashboard from './components/student/StudentDashboard'
import StudentEvents from './components/student/StudentEvents'
import AttendanceHistory from './components/student/AttendanceHistory'
import Feedback from './components/student/Feedback'
import MyQRCode from './components/student/MyQRCode'
import StudentSettings from './components/student/StudentSettings'

function ProtectedRoute({ children, roles }) {
  const { currentUser } = useAuth()
  if (!currentUser) return <Navigate to="/login" replace />
  if (roles && !roles.includes(currentUser.role)) return <Navigate to="/" replace />
  return children
}

function DefaultRedirect() {
  const { currentUser } = useAuth()
  if (!currentUser) return <Navigate to="/login" replace />
  if (currentUser.role === 'admin') return <Navigate to="/admin/dashboard" replace />
  if (currentUser.role === 'organizer') return <Navigate to="/organizer/dashboard" replace />
  return <Navigate to="/student/dashboard" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Admin */}
      <Route path="/admin" element={
        <ProtectedRoute roles={['admin']}><Layout /></ProtectedRoute>
      }>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="events" element={<EventManagement />} />
        <Route path="approvals" element={<Approvals />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="organizations" element={<OrganizationsClubs />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
        <Route index element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* Organizer */}
      <Route path="/organizer" element={
        <ProtectedRoute roles={['organizer']}><Layout /></ProtectedRoute>
      }>
        <Route path="dashboard" element={<OrgDashboard />} />
        <Route path="create-event" element={<CreateEvent />} />
        <Route path="my-events" element={<MyEvents />} />
        <Route path="registrations" element={<Registrations />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="analytics" element={<OrgAnalytics />} />
        <Route path="qr-scanner" element={<QRScanner />} />
        <Route path="settings" element={<OrgSettings />} />
        <Route index element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* Student */}
      <Route path="/student" element={
        <ProtectedRoute roles={['student']}><Layout /></ProtectedRoute>
      }>
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="events" element={<StudentEvents />} />
        <Route path="attendance-history" element={<AttendanceHistory />} />
        <Route path="feedback" element={<Feedback />} />
        <Route path="my-qr" element={<MyQRCode />} />
        <Route path="settings" element={<StudentSettings />} />
        <Route index element={<Navigate to="dashboard" replace />} />
      </Route>

      <Route path="*" element={<DefaultRedirect />} />
    </Routes>
  )
}