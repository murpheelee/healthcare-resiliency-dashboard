import { Shield, Activity, AlertTriangle } from 'lucide-react'

function Header() {
  return (
    <header className="header">
      <h1>
        <Shield size={24} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />
        Healthcare Cyber Resiliency Dashboard
      </h1>
      <p className="subtitle">
        <Activity size={14} style={{ display: 'inline', marginRight: '0.25rem' }} />
        Live threat monitoring for healthcare infrastructure
      </p>
    </header>
  )
}

export default Header
