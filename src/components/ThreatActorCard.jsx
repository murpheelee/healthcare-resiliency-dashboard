import { useState, useEffect } from 'react'
import { Skull, TrendingUp, Shield, AlertTriangle } from 'lucide-react'
import './ThreatActorCard.css'

const THREAT_ACTORS = [
  {
    name: 'ALPHV / BlackCat',
    aliases: ['BlackCat', 'AlphaV'],
    status: 'Active',
    intent: 'Ransomware-as-a-Service (RaaS)',
    healthcareIncidents: 47,
    lastActivity: '2026-05-03',
    ttps: ['T1562.001 - Disable Security Tools', 'T1486 - Data Encrypted for Impact', 'T1048 - Exfiltration Over Alternative Protocol'],
    description: 'Most prolific healthcare-targeting ransomware group. Responsible for Change Healthcare attack (Feb 2024). Uses double-extortion.'
  },
  {
    name: 'Scattered Spider',
    aliases: ['Scattered Spider', 'Muddled Libra', 'Octo Tempest'],
    status: 'Active',
    intent: 'Financial theft, ransomware',
    healthcareIncidents: 23,
    lastActivity: '2026-05-07',
    ttps: ['T1566.002 - Spearphishing Link', 'T1078.004 - Valid Accounts: Cloud IAM', 'T1005 - Data from Cloud Storage'],
    description: 'Specializes in social engineering and business email compromise. Targets healthcare call centers and help desks.'
  },
  {
    name: 'LockBit',
    aliases: ['LockBit 3.0', 'LockBit Black'],
    status: 'Active (Resurgent)',
    intent: 'RaaS (resumed operations after takedown)',
    healthcareIncidents: 31,
    lastActivity: '2026-04-28',
    ttps: ['T1486 - Data Encrypted for Impact', 'T1490 - Inhibit System Recovery', 'T1021.003 - Remote Services: SSH'],
    description: 'Despite law enforcement takedown, LockBit has resurfaced. Healthcare remains primary target for maximum disruption.'
  }
]

function ThreatActorCard() {
  const [actors, setActors] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => {
      setActors(THREAT_ACTORS)
      setLoading(false)
    }, 1200)
  }, [])

  return (
    <div className="card threat-actor-card">
      <div className="card-header">
        <Skull size={18} className="card-icon threat-icon" />
        <span className="card-title">Healthcare Threat Actors</span>
      </div>

      {loading ? (
        <div className="loading">Loading threat intel...</div>
      ) : (
        <div className="actor-list">
          {actors.map((actor) => (
            <div key={actor.name} className="actor-item">
              <div className="actor-header">
                <div className="actor-name-group">
                  <span className="actor-name">{actor.name}</span>
                  <span className="actor-aliases">{actor.aliases.join(', ')}</span>
                </div>
                <span className={`actor-status status-${actor.status.toLowerCase().replace(' ', '-')}`}>
                  {actor.status}
                </span>
              </div>
              <p className="actor-description">{actor.description}</p>
              <div className="actor-stats">
                <span className="stat">
                  <TrendingUp size={12} /> {actor.healthcareIncidents} healthcare incidents (90d)
                </span>
                <span className="stat">
                  <AlertTriangle size={12} /> Last: {actor.lastActivity}
                </span>
              </div>
              <div className="actor-ttps">
                <span className="ttps-label">Key TTPs:</span>
                {actor.ttps.slice(0, 2).map((ttp) => (
                  <span key={ttp} className="ttp-chip">{ttp.split(' - ')[0]}</span>
                ))}
                {actor.ttps.length > 2 && (
                  <span className="ttp-more">+{actor.ttps.length - 2} more</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ThreatActorCard
