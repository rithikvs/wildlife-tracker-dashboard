import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Search, 
  Filter, 
  Download,
  AlertTriangle,
  CheckCircle,
  Clock,
  MapPin
} from 'lucide-react'
import axios from '../config/axios'

const Admin = () => {
  const { user } = useAuth()
  const [animals, setAnimals] = useState([])
  const [filteredAnimals, setFilteredAnimals] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingAnimal, setEditingAnimal] = useState(null)
  const [newAnimal, setNewAnimal] = useState({
    name: '',
    species: '',
    location: { lat: '', lng: '' },
    status: 'active',
    health: 'good'
  })

  useEffect(() => {
    fetchAnimals()
  }, [])

  useEffect(() => {
    filterAnimals()
  }, [animals, searchTerm, filterStatus])

  const fetchAnimals = async () => {
    try {
      const response = await axios.get('/api/animals')
      setAnimals(response.data.data || response.data)
    } catch (error) {
      console.error('Error fetching animals:', error)
      // Mock data for demonstration
      setAnimals([
        {
          _id: '1',
          name: 'Leo',
          species: 'Lion',
          location: { lat: -1.2921, lng: 36.8219 },
          lastSeen: new Date().toISOString(),
          status: 'active',
          health: 'good',
          trackingId: 'TRK001'
        },
        {
          _id: '2',
          name: 'Dumbo',
          species: 'Elephant',
          location: { lat: -1.3021, lng: 36.8319 },
          lastSeen: new Date().toISOString(),
          status: 'active',
          health: 'good',
          trackingId: 'TRK002'
        },
        {
          _id: '3',
          name: 'Stretch',
          species: 'Giraffe',
          location: { lat: -1.2821, lng: 36.8419 },
          lastSeen: new Date().toISOString(),
          status: 'active',
          health: 'monitoring',
          trackingId: 'TRK003'
        },
        {
          _id: '4',
          name: 'Stripes',
          species: 'Zebra',
          location: { lat: -1.3121, lng: 36.8119 },
          lastSeen: new Date().toISOString(),
          status: 'inactive',
          health: 'critical',
          trackingId: 'TRK004'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const filterAnimals = () => {
    let filtered = animals

    if (searchTerm) {
      filtered = filtered.filter(animal =>
        animal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        animal.species.toLowerCase().includes(searchTerm.toLowerCase()) ||
        animal.trackingId.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(animal => animal.status === filterStatus)
    }

    setFilteredAnimals(filtered)
  }

  const handleAddAnimal = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post('/api/animals', {
        ...newAnimal,
        location: {
          lat: parseFloat(newAnimal.location.lat),
          lng: parseFloat(newAnimal.location.lng)
        }
      })
      setAnimals([...animals, response.data.data || response.data])
      setShowAddModal(false)
      setNewAnimal({
        name: '',
        species: '',
        location: { lat: '', lng: '' },
        status: 'active',
        health: 'good'
      })
    } catch (error) {
      console.error('Error adding animal:', error)
      // For demo, add to local state
      const mockAnimal = {
        _id: Date.now().toString(),
        ...newAnimal,
        location: {
          lat: parseFloat(newAnimal.location.lat),
          lng: parseFloat(newAnimal.location.lng)
        },
        lastSeen: new Date().toISOString(),
        trackingId: `TRK${String(animals.length + 1).padStart(3, '0')}`
      }
      setAnimals([...animals, mockAnimal])
      setShowAddModal(false)
      setNewAnimal({
        name: '',
        species: '',
        location: { lat: '', lng: '' },
        status: 'active',
        health: 'good'
      })
    }
  }

  const handleDeleteAnimal = async (id) => {
    if (window.confirm('Are you sure you want to delete this animal record?')) {
      try {
        await axios.delete(`/api/animals/${id}`)
        setAnimals(animals.filter(animal => animal._id !== id))
      } catch (error) {
        console.error('Error deleting animal:', error)
        // For demo, remove from local state
        setAnimals(animals.filter(animal => animal._id !== id))
      }
    }
  }

  const exportData = () => {
    const csvContent = [
      ['Name', 'Species', 'Status', 'Health', 'Latitude', 'Longitude', 'Last Seen', 'Tracking ID'],
      ...filteredAnimals.map(animal => [
        animal.name,
        animal.species,
        animal.status,
        animal.health,
        animal.location.lat,
        animal.location.lng,
        new Date(animal.lastSeen).toLocaleString(),
        animal.trackingId
      ])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'wildlife-data.csv'
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return <CheckCircle size={16} color="#10b981" />
      case 'inactive':
        return <Clock size={16} color="#6b7280" />
      default:
        return <AlertTriangle size={16} color="#f59e0b" />
    }
  }

  const getHealthColor = (health) => {
    switch (health) {
      case 'good':
        return '#10b981'
      case 'monitoring':
        return '#f59e0b'
      case 'critical':
        return '#ef4444'
      default:
        return '#6b7280'
    }
  }

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '50vh' 
      }}>
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ color: '#2d5a27', marginBottom: '0.5rem' }}>
          Admin Dashboard
        </h1>
        <p style={{ color: '#6b7280' }}>
          Welcome back, {user?.name}. Manage wildlife tracking data and system settings.
        </p>
      </div>

      {/* Controls */}
      <div className="card" style={{ marginBottom: '2rem' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flex: 1 }}>
            <div style={{ position: 'relative', minWidth: '250px' }}>
              <Search size={20} style={{ 
                position: 'absolute', 
                left: '0.75rem', 
                top: '50%', 
                transform: 'translateY(-50%)',
                color: '#6b7280'
              }} />
              <input
                type="text"
                placeholder="Search animals..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
              />
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="form-input"
              style={{ minWidth: '150px' }}
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={exportData}
              className="btn btn-secondary"
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <Download size={16} />
              Export
            </button>
            <button 
              onClick={() => setShowAddModal(true)}
              className="btn btn-primary"
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <Plus size={16} />
              Add Animal
            </button>
          </div>
        </div>
      </div>

      {/* Animals Table */}
      <div className="card">
        <h3 style={{ marginBottom: '1.5rem', color: '#2d5a27' }}>
          Wildlife Tracking Records ({filteredAnimals.length})
        </h3>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151' }}>Animal</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151' }}>Species</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151' }}>Status</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151' }}>Health</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151' }}>Location</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151' }}>Last Seen</th>
                <th style={{ padding: '1rem', textAlign: 'left', color: '#374151' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAnimals.map((animal) => (
                <tr key={animal._id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '1rem' }}>
                    <div>
                      <div style={{ fontWeight: '500' }}>{animal.name}</div>
                      <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                        {animal.trackingId}
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '1rem' }}>{animal.species}</td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {getStatusIcon(animal.status)}
                      <span className={`status status-${animal.status}`}>
                        {animal.status}
                      </span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ 
                      color: getHealthColor(animal.health),
                      fontWeight: '500'
                    }}>
                      {animal.health}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <MapPin size={14} color="#6b7280" />
                      <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                        {animal.location.lat.toFixed(4)}, {animal.location.lng.toFixed(4)}
                      </span>
                    </div>
                  </td>
                  <td style={{ padding: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
                    {new Date(animal.lastSeen).toLocaleString()}
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        onClick={() => setEditingAnimal(animal)}
                        style={{ 
                          background: 'none', 
                          border: 'none', 
                          cursor: 'pointer',
                          color: '#059669'
                        }}
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDeleteAnimal(animal._id)}
                        style={{ 
                          background: 'none', 
                          border: 'none', 
                          cursor: 'pointer',
                          color: '#dc2626'
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredAnimals.length === 0 && (
          <div style={{ 
            textAlign: 'center', 
            padding: '3rem', 
            color: '#6b7280' 
          }}>
            No animals found matching your criteria.
          </div>
        )}
      </div>

      {/* Add Animal Modal */}
      {showAddModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div className="card" style={{ width: '500px', maxWidth: '90vw' }}>
            <h3 style={{ marginBottom: '1.5rem', color: '#2d5a27' }}>Add New Animal</h3>
            
            <form onSubmit={handleAddAnimal}>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  value={newAnimal.name}
                  onChange={(e) => setNewAnimal({ ...newAnimal, name: e.target.value })}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Species</label>
                <select
                  value={newAnimal.species}
                  onChange={(e) => setNewAnimal({ ...newAnimal, species: e.target.value })}
                  className="form-input"
                  required
                >
                  <option value="">Select Species</option>
                  <option value="Lion">Lion</option>
                  <option value="Elephant">Elephant</option>
                  <option value="Giraffe">Giraffe</option>
                  <option value="Zebra">Zebra</option>
                  <option value="Rhino">Rhino</option>
                  <option value="Leopard">Leopard</option>
                  <option value="Buffalo">Buffalo</option>
                  <option value="Cheetah">Cheetah</option>
                </select>
              </div>

              <div className="grid grid-2">
                <div className="form-group">
                  <label className="form-label">Latitude</label>
                  <input
                    type="number"
                    step="any"
                    value={newAnimal.location.lat}
                    onChange={(e) => setNewAnimal({ 
                      ...newAnimal, 
                      location: { ...newAnimal.location, lat: e.target.value }
                    })}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Longitude</label>
                  <input
                    type="number"
                    step="any"
                    value={newAnimal.location.lng}
                    onChange={(e) => setNewAnimal({ 
                      ...newAnimal, 
                      location: { ...newAnimal.location, lng: e.target.value }
                    })}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-2">
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select
                    value={newAnimal.status}
                    onChange={(e) => setNewAnimal({ ...newAnimal, status: e.target.value })}
                    className="form-input"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Health</label>
                  <select
                    value={newAnimal.health}
                    onChange={(e) => setNewAnimal({ ...newAnimal, health: e.target.value })}
                    className="form-input"
                  >
                    <option value="good">Good</option>
                    <option value="monitoring">Monitoring</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  Add Animal
                </button>
                <button 
                  type="button" 
                  onClick={() => setShowAddModal(false)}
                  className="btn btn-secondary"
                  style={{ flex: 1 }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Admin