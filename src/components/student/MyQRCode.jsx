// src/components/student/MyQRCode.jsx
import { useAuth } from '../../context/AuthContext'

// Simple SVG QR pattern (decorative, represents a real QR layout)
function QRPattern({ value }) {
  const size = 200
  const cells = 21
  const cell = size / cells
  // Deterministic pseudo-random based on string
  const hash = (s) => s.split('').reduce((a,c) => a + c.charCodeAt(0), 0)
  const seed = hash(value || 'QR')
  const rand = (i) => (seed * (i + 7) * 31337) % 97 > 40

  // Finder patterns (top-left, top-right, bottom-left)
  const finder = new Set()
  const addFinder = (ox, oy) => {
    for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) {
      if (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4)) finder.add(`${ox+r},${oy+c}`)
    }
  }
  addFinder(0,0); addFinder(0,14); addFinder(14,0)

  const cells2d = []
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const key = `${r},${c}`
      let dark = false
      if (finder.has(key)) { dark = true }
      else if (r < 8 && c < 8) { dark = false }
      else if (r < 8 && c >= 14) { dark = false }
      else if (r >= 14 && c < 8) { dark = false }
      else { dark = rand(r * cells + c) }
      cells2d.push({ r, c, dark })
    }
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} xmlns="http://www.w3.org/2000/svg">
      <rect width={size} height={size} fill="white" />
      {cells2d.map(({ r, c, dark }) => dark ? (
        <rect key={`${r}-${c}`} x={c * cell} y={r * cell} width={cell} height={cell} fill="#1a1a2e" />
      ) : null)}
    </svg>
  )
}

export default function MyQRCode() {
  const { currentUser } = useAuth()
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase()
  const initials = currentUser?.name.split(' ').map(n => n[0]).slice(0, 2).join('')

  return (
    <div className="student-page">
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: '#7c3aed', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 20, height: 2, background: '#7c3aed', borderRadius: 2 }} /> {today}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, background: '#f5f3ff', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>QR</div>
          <div style={{ fontSize: 28, fontWeight: 900 }}>My QR Code</div>
        </div>
        <div style={{ fontSize: 13.5, color: '#9ca3af', marginTop: 4 }}>Present this QR to the event organizer to mark your attendance.</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* QR Card */}
        <div className="qr-card" style={{ width: 360, marginBottom: 16 }}>
          {/* Avatar */}
          <div style={{ width: 80, height: 80, borderRadius: '50%', border: '3px solid rgba(255,255,255,.3)', margin: '0 auto 14px', background: 'linear-gradient(135deg,#7c3aed,#4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 800, color: 'white' }}>
            {initials}
          </div>
          <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 10 }}>{currentUser.name}</div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 8, flexWrap: 'wrap' }}>
            <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '4px 12px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 5 }}>
              QR {currentUser.studentNo}
            </span>
            <span style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '4px 12px', fontSize: 12 }}>
              {currentUser.yearLevel} — {currentUser.section?.replace('Section ', '')}
            </span>
          </div>
          <span style={{ background: 'rgba(34,197,94,.3)', borderRadius: 20, padding: '4px 14px', fontSize: 12, color: '#bbf7d0', fontWeight: 600 }}>
            📍 {currentUser.department}
          </span>
        </div>

        {/* QR Code box */}
        <div style={{ background: 'white', borderRadius: 16, padding: '2px', boxShadow: '0 4px 20px rgba(0,0,0,.1)', border: '1px dashed #e5e7eb', marginBottom: 16 }}>
          <div style={{ padding: 16 }}>
            <QRPattern value={currentUser.studentNo} />
          </div>
        </div>

        {/* Instruction */}
        <div style={{ background: 'white', borderRadius: 14, padding: '14px 20px', width: 360, display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 1px 3px rgba(0,0,0,.05)', marginBottom: 14 }}>
          <div style={{ width: 36, height: 36, background: '#f5f3ff', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>↔</div>
          <div style={{ fontSize: 13 }}>
            Show this QR code to the <strong>event organizer</strong> at the entrance for quick attendance marking.
          </div>
        </div>

        <div style={{ fontSize: 12.5, color: '#9ca3af', display: 'flex', gap: 12, alignItems: 'center' }}>
          <span style={{ color: '#22c55e' }}>✓ Secure</span>
          <span>•</span>
          <span style={{ color: '#22c55e' }}>✓ Unique</span>
          <span>•</span>
          <span style={{ color: '#22c55e' }}>✓ Personal</span>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
          <button style={{ background: '#7c3aed', color: 'white', border: 'none', borderRadius: 12, padding: '10px 24px', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>⬇ Download</button>
          <button style={{ background: 'white', color: '#7c3aed', border: '2px solid #c4b5fd', borderRadius: 12, padding: '10px 24px', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>🔄 Refresh</button>
        </div>
      </div>
    </div>
  )
}