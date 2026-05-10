import { useState, useEffect } from 'react'
import { Bug, ExternalLink, AlertCircle } from 'lucide-react'
import './CVECard.css'

// Sample CVE data for demo
const SAMPLE_CVES = [
  {
    id: 'CVE-2024-1701',
    description: 'Clipchamp.exe vulnerable to arbitrary code execution via malicious video file',
    severity: 'Critical',
    cvss: 9.8,
    affected: 'Microsoft Clipchamp (pre-installed on Windows 11)',
    patched: false,
    healthcareRelevance: 'Could affect clinical workstations if attackers deliver via phishing'
  },
  {
    id: 'CVE-2024-21413',
    description: 'Microsoft Outlook remote code execution via malicious hyperlink',
    severity: 'Critical',
    cvss: 9.8,
    affected: 'Microsoft Outlook',
    patched: true,
    healthcareRelevance: 'Primary attack vector for healthcare phishing campaigns'
  },
  {
    id: 'CVE-2024-23897',
    description: 'Jenkins vulnerability allowing arbitrary file read via CLI argument handling',
    severity: 'High',
    cvss: 8.8,
    affected: 'Jenkins (commonly used in DevOps/SecOps pipelines)',
    patched: false,
    healthcareRelevance: 'Could expose credentials in CI/CD pipelines used for security tooling'
  },
  {
    id: 'CVE-2024-20698',
    description: 'Windows Win32k privilege escalation allowing kernel code execution',
    severity: 'High',
    cvss: 7.8,
    affected: 'Windows 10/11, Windows Server',
    patched: true,
    healthcareRelevance: 'End-user workstation elevation; common in ransomware pre-exploitation'
  }
]

function CVECard() {
  const [cves, setCves] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching CVE data
    setTimeout(() => {
      setCves(SAMPLE_CVES)
      setLoading(false)
    }, 800)
  }, [])

  const getSeverityClass = (severity) => {
    switch (severity) {
      case 'Critical': return 'severity-critical'
      case 'High': return 'severity-high'
      case 'Medium': return 'severity-medium'
      default: return 'severity-low'
    }
  }

  return (
    <div className="card cve-card">
      <div className="card-header">
        <Bug size={18} className="card-icon" />
        <span className="card-title">Healthcare CVE Watch</span>
      </div>

      {loading ? (
        <div className="loading">Loading CVE feeds...</div>
      ) : (
        <div className="cve-list">
          {cves.map((cve) => (
            <div key={cve.id} className="cve-item">
              <div className="cve-header">
                <a
                  href={`https://nvd.nist.gov/vuln/detail/${cve.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cve-id"
                >
                  {cve.id} <ExternalLink size={12} />
                </a>
                <span className={`cve-severity ${getSeverityClass(cve.severity)}`}>
                  {cve.severity}
                </span>
              </div>
              <p className="cve-description">{cve.description}</p>
              <p className="cve-healthcare-relevance">
                <AlertCircle size={12} /> {cve.healthcareRelevance}
              </p>
              <div className="cve-meta">
                <span>CVSS: <strong>{cve.cvss}</strong></span>
                <span>Affected: {cve.affected}</span>
                <span className={cve.patched ? 'patched' : 'unpatched'}>
                  {cve.patched ? '✓ Patched' : '⚠ Unpatched'}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CVECard
