import React, { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import axios from '../config/axios'

const AnimalChart = () => {
  const [chartData, setChartData] = useState([])
  const [pieData, setPieData] = useState([])

  useEffect(() => {
    fetchChartData()
  }, [])

  const fetchChartData = async () => {
    try {
      // Comment out API call for now since backend is not running
      // const response = await axios.get('/api/animals/stats')
      // const data = response.data.data || response.data
      // setChartData(data.speciesCount)
      // setPieData(data.healthStatus)
      
      // Use mock data directly for Indian wildlife
      setChartData([
        { species: 'Tigers', count: 12, active: 10, monitoring: 2 },
        { species: 'Elephants', count: 8, active: 7, monitoring: 1 },
        { species: 'Leopards', count: 15, active: 13, monitoring: 2 },
        { species: 'Rhinoceros', count: 5, active: 4, monitoring: 1 },
        { species: 'Sloth Bears', count: 7, active: 6, monitoring: 1 },
        { species: 'Gaurs', count: 10, active: 9, monitoring: 1 },
        { species: 'Nilgais', count: 11, active: 10, monitoring: 1 },
        { species: 'Blackbucks', count: 7, active: 6, monitoring: 1 }
      ])
      
      setPieData([
        { name: 'Healthy', value: 62, color: '#10b981' },
        { name: 'Monitoring', value: 10, color: '#f59e0b' },
        { name: 'Critical', value: 3, color: '#ef4444' }
      ])
    } catch (error) {
      console.error('Error fetching chart data:', error)
      // Fallback mock data
      setChartData([
        { species: 'Tigers', count: 12, active: 10, monitoring: 2 },
        { species: 'Elephants', count: 8, active: 7, monitoring: 1 },
        { species: 'Leopards', count: 15, active: 13, monitoring: 2 },
        { species: 'Rhinoceros', count: 5, active: 4, monitoring: 1 },
        { species: 'Sloth Bears', count: 7, active: 6, monitoring: 1 }
      ])
      
      setPieData([
        { name: 'Healthy', value: 62, color: '#10b981' },
        { name: 'Monitoring', value: 10, color: '#f59e0b' },
        { name: 'Critical', value: 3, color: '#ef4444' }
      ])
    }
  }

  const COLORS = ['#10b981', '#f59e0b', '#ef4444']

  return (
    <div className="grid grid-2" style={{ marginTop: '2rem' }}>
      <div className="card">
        <h3 style={{ marginBottom: '1rem', color: '#2d5a27' }}>Species Population</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="species" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="active" fill="#10b981" name="Active" />
            <Bar dataKey="monitoring" fill="#f59e0b" name="Monitoring" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1rem', color: '#2d5a27' }}>Health Status Distribution</h3>
        <div style={{ marginBottom: '1rem' }}>
          <p style={{ fontSize: '0.9rem', color: '#555' }}>
            This chart shows the health distribution of all tracked animals. Data is calculated by aggregating the health status of each animal across all species. 
            <span style={{ fontWeight: 'bold' }}>Healthy</span> animals show normal behavior and vital signs, 
            <span style={{ fontWeight: 'bold' }}>Monitoring</span> indicates animals that require observation, and 
            <span style={{ fontWeight: 'bold' }}>Critical</span> represents animals needing immediate attention.
          </p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default AnimalChart