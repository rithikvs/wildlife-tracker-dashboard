import React, { useEffect, useState } from 'react'
import WildlifeMap from '../components/WildlifeMap'
import AnimalChart from '../components/AnimalChart'
import { Activity, MapPin, Heart, AlertTriangle } from 'lucide-react'
import axios from '../config/axios'

const Home = () => {
  const [stats, setStats] = useState({
    totalAnimals: 0,
    activeAnimals: 0,
    healthyAnimals: 0,
    alertsCount: 0
  })

  useEffect(() => {
    fetchStats()
    
    // Set up real-time updates
    const interval = setInterval(fetchStats, 60000) // Update every minute
    
    return () => clearInterval(interval)
  }, [])

  const fetchStats = async () => {
    try {
      // Comment out API call for now since backend is not running
      // const response = await axios.get('/api/animals/dashboard-stats')
      // setStats(response.data.data || response.data)
      
      // Use mock data directly
      setStats({
        totalAnimals: 75,
        activeAnimals: 68,
        healthyAnimals: 62,
        alertsCount: 3
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
      // Mock data for demonstration
      setStats({
        totalAnimals: 75,
        activeAnimals: 68,
        healthyAnimals: 62,
        alertsCount: 3
      })
    }
  }

  return (
    <div>
      {/* Hero Section */}
      <div className="dashboard-header">
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>
            Wildlife Tracking Dashboard
          </h1>
          <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>
            Real-time monitoring and tracking of wildlife populations
          </p>
        </div>
      </div>

      <div className="container">
        {/* Statistics Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <Activity size={32} color="#059669" style={{ marginBottom: '1rem' }} />
            <div className="stat-number">{stats.totalAnimals}</div>
            <div className="stat-label">Total Animals</div>
          </div>
          
          <div className="stat-card">
            <MapPin size={32} color="#059669" style={{ marginBottom: '1rem' }} />
            <div className="stat-number">{stats.activeAnimals}</div>
            <div className="stat-label">Active Tracking</div>
          </div>
          
          <div className="stat-card">
            <Heart size={32} color="#059669" style={{ marginBottom: '1rem' }} />
            <div className="stat-number">{stats.healthyAnimals}</div>
            <div className="stat-label">Healthy Animals</div>
          </div>
          
          <div className="stat-card">
            <AlertTriangle size={32} color="#dc2626" style={{ marginBottom: '1rem' }} />
            <div className="stat-number">{stats.alertsCount}</div>
            <div className="stat-label">Active Alerts</div>
          </div>
        </div>

        {/* Live Map */}
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h2 style={{ marginBottom: '1rem', color: '#2d5a27' }}>
            Live Animal Tracking
          </h2>
          <WildlifeMap />
        </div>

        {/* Charts */}
        <AnimalChart />

        {/* Recent Activity */}
        <div className="card" style={{ marginTop: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', color: '#2d5a27' }}>Recent Activity</h3>
          <div className="grid">
            <div style={{ padding: '1rem', borderLeft: '4px solid #10b981', backgroundColor: '#f0fdf4' }}>
              <p><strong>Shere the Tiger</strong> - Location updated</p>
              <small style={{ color: '#6b7280' }}>2 minutes ago</small>
            </div>
            <div style={{ padding: '1rem', borderLeft: '4px solid #f59e0b', backgroundColor: '#fffbeb' }}>
              <p><strong>Bagheera the Leopard</strong> - Health status: Monitoring</p>
              <small style={{ color: '#6b7280' }}>15 minutes ago</small>
            </div>
            <div style={{ padding: '1rem', borderLeft: '4px solid #10b981', backgroundColor: '#f0fdf4' }}>
              <p><strong>Raja the Elephant</strong> - Entered safe zone</p>
              <small style={{ color: '#6b7280' }}>1 hour ago</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home