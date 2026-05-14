// src/pages/Login.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const DEMO = [
  { role: 'Admin', email: 'sofia@gmail.com', password: 'admin123', color: '#4361ee' },
  { role: 'Organizer', email: 'khaya@gmail.com', password: 'org123', color: '#7c3aed' },
  { role: 'Student', email: 'trisha@gmail.com', password: 'student123', color: '#22c55e' },
]

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    setTimeout(() => {
      const result = login(email.trim(), password)
      setLoading(false)
      if (result.success) {
        if (result.role === 'admin') navigate('/admin/dashboard')
        else if (result.role === 'organizer') navigate('/organizer/dashboard')
        else navigate('/student/dashboard')
      } else {
        setError('Invalid email or password. Try the demo credentials below.')
      }
    }, 400)
  }

  const fillDemo = (d) => {
    setEmail(d.email)
    setPassword(d.password)
    setError('')
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <div className="logo-icon" style={{ width: 44, height: 44, fontSize: 16 }}>SEMS</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>SEMS</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Admin Panel</div>
          </div>
        </div>
        <div className="login-title">Welcome back 👋</div>
        <div className="login-sub">Sign in to your account to continue.</div>

        <div className="demo-creds">
          <div className="demo-title">Quick Demo Login</div>
          {DEMO.map(d => (
            <div key={d.role} className="demo-item" onClick={() => fillDemo(d)}>
              <span className="demo-role" style={{ color: d.color }}>{d.role}</span>
              <span className="demo-email">{d.email}</span>
            </div>
          ))}
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email" className="form-input" placeholder="Enter your email"
              value={email} onChange={e => setEmail(e.target.value)} required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password" className="form-input" placeholder="Enter your password"
              value={password} onChange={e => setPassword(e.target.value)} required
            />
          </div>
          <button
            type="submit" className="btn btn-primary" disabled={loading}
            style={{ width: '100%', justifyContent: 'center', padding: '11px', marginTop: 8 }}
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}