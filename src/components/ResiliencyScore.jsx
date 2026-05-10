import { useState, useEffect } from 'react'
import './ResiliencyScore.css'

function ResiliencyScore({ score, loading }) {
  const [animatedScore, setAnimatedScore] = useState(0)

  useEffect(() => {
    if (score !== null && !loading) {
      // Animate score counting up
      const duration = 1500
      const steps = 60
      const increment = score / steps
      let current = 0
      const interval = setInterval(() => {
        current += increment
        if (current >= score) {
          setAnimatedScore(score)
          clearInterval(interval)
        } else {
          setAnimatedScore(Math.floor(current))
        }
      }, duration / steps)
      return () => clearInterval(interval)
    }
  }, [score, loading])

  const getScoreClass = (s) => {
    if (s === null) return ''
    if (s < 50) return 'score-critical'
    if (s < 75) return 'score-warning'
    return 'score-good'
  }

  const getLabel = (s) => {
    if (s === null) return 'No Data'
    if (s < 50) return 'Critical Risk'
    if (s < 75) return 'Moderate Risk'
    return 'Good Standing'
  }

  if (loading) {
    return (
      <div className="card resiliency-score">
        <div className="card-header">
          <span className="card-title">Organization Resiliency Score</span>
        </div>
        <div className="loading">Loading...</div>
      </div>
    )
  }

  return (
    <div className="card resiliency-score">
      <div className="card-header">
        <span className="card-title">Organization Resiliency Score</span>
      </div>
      <div className={`score ${getScoreClass(animatedScore)}`}>
        {animatedScore}
      </div>
      <div className="score-label">{getLabel(animatedScore)}</div>
      <div className="score-breakdown">
        <div className="breakdown-item">
          <span className="breakdown-label">CVE Exposure</span>
          <span className="breakdown-value breakdown-medium">Medium</span>
        </div>
        <div className="breakdown-item">
          <span className="breakdown-label">Threat Actor Activity</span>
          <span className="breakdown-value breakdown-high">High</span>
        </div>
        <div className="breakdown-item">
          <span className="breakdown-label">External Surface</span>
          <span className="breakdown-value breakdown-low">Low</span>
        </div>
        <div className="breakdown-item">
          <span className="breakdown-label">MITRE ATT&CK Coverage</span>
          <span className="breakdown-value breakdown-medium">72%</span>
        </div>
      </div>
    </div>
  )
}

export default ResiliencyScore
