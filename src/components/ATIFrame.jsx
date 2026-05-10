import { useState } from 'react'
import { BarChart2, RefreshCw } from 'lucide-react'
import './ATIFrame.css'

const HEALTHCARE_TACTICS = [
  { name: 'Initial Access', coverage: 85, techniques: 12 },
  { name: 'Execution', coverage: 78, techniques: 9 },
  { name: 'Persistence', coverage: 65, techniques: 11 },
  { name: 'Privilege Escalation', coverage: 72, techniques: 8 },
  { name: 'Defense Evasion', coverage: 58, techniques: 14 },
  { name: 'Credential Access', coverage: 81, techniques: 7 },
  { name: 'Discovery', coverage: 69, techniques: 10 },
  { name: 'Lateral Movement', coverage: 54, techniques: 6 },
  { name: 'Collection', coverage: 47, techniques: 5 },
  { name: 'Exfiltration', coverage: 62, techniques: 4 },
  { name: 'Impact', coverage: 88, techniques: 8 }
]

function ATIFrame() {
  const [activeTactic, setActiveTactic] = useState(null)

  return (
    <div className="card ati-frame">
      <div className="card-header">
        <BarChart2 size={18} className="card-icon" />
        <span className="card-title">MITRE ATT&CK Healthcare Coverage</span>
        <button className="refresh-btn" title="Refresh data">
          <RefreshCw size={14} />
        </button>
      </div>

      <div className="ati-content">
        <div className="ati-chart">
          {HEALTHCARE_TACTICS.map((tactic) => (
            <div
              key={tactic.name}
              className={`ati-bar ${activeTactic === tactic.name ? 'active' : ''}`}
              onMouseEnter={() => setActiveTactic(tactic.name)}
              onMouseLeave={() => setActiveTactic(null)}
            >
              <div className="bar-label">{tactic.name}</div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    width: `${tactic.coverage}%`,
                    backgroundColor: tactic.coverage >= 80
                      ? 'var(--accent-green)'
                      : tactic.coverage >= 60
                      ? 'var(--accent-yellow)'
                      : 'var(--accent-red)'
                  }}
                />
              </div>
              <div className="bar-value">{tactic.coverage}%</div>
            </div>
          ))}
        </div>

        <div className="ati-legend">
          <div className="legend-item">
            <span className="legend-dot good" />
            <span>80%+ Coverage (strong)</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot warning" />
            <span>60-79% Coverage (moderate)</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot critical" />
            <span>&lt;60% Coverage (gap)</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ATIFrame
