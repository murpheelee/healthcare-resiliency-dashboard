import { useState, useEffect } from 'react'
import Header from './components/Header'
import ResiliencyScore from './components/ResiliencyScore'
import CVECard from './components/CVECard'
import ThreatActorCard from './components/ThreatActorCard'
import ATIFrame from './components/ATIFrame'

function App() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Simulate initial data load
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="app">
        <Header />
        <div className="loading">
          <p>Initializing healthcare threat feeds...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <Header />
      <main className="main">
        <div className="dashboard-grid">
          <ResiliencyScore score={null} loading={false} />
          <CVECard />
          <ThreatActorCard />
        </div>
        <ATIFrame />
      </main>
    </div>
  )
}

export default App
