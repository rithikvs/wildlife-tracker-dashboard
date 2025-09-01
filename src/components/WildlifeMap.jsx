import React, { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet'
import L from 'leaflet'
import axios from '../config/axios'

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// Custom animal icons
const createAnimalIcon = (animal, health) => {
  const colors = {
    'Tiger': '#ff6b35',
    'Elephant': '#4a90e2',
    'Leopard': '#f5a623',
    'Rhinoceros': '#7ed321',
    'Sloth Bear': '#9013fe',
    'Gaur': '#bd10e0',
    'Nilgai': '#b8e986',
    'Blackbuck': '#50e3c2'
  }
  
  // Add pulsing effect for critical animals
  const isCritical = health === 'critical';
  const borderColor = isCritical ? 'red' : 'white';
  const animationClass = isCritical ? 'critical-animal-pulse' : '';
  
  return L.divIcon({
    html: `<div class="${animationClass}" style="
      background-color: ${colors[animal] || '#666'};
      width: 20px;
      height: 20px;
      border-radius: 50%;
      border: 2px solid ${borderColor};
      box-shadow: 0 2px 4px rgba(0,0,0,0.3);
    "></div>`,
    className: 'custom-div-icon',
    iconSize: [20, 20],
    iconAnchor: [10, 10]
  })
}

// Component to track animal paths
const AnimalTracker = ({ animal }) => {
  const [path, setPath] = useState([])
  
  // Get color for animal species
  const getAnimalColor = (species) => {
    const colors = {
      'Tiger': '#ff6b35',
      'Elephant': '#4a90e2',
      'Leopard': '#f5a623',
      'Rhinoceros': '#7ed321',
      'Sloth Bear': '#9013fe',
      'Gaur': '#bd10e0',
      'Nilgai': '#b8e986',
      'Blackbuck': '#50e3c2'
    }
    return colors[species] || '#666'
  }
  
  useEffect(() => {
    // Add current location to path if it changed
    if (animal.prevLocation && animal.location) {
      setPath(prevPath => [
        ...prevPath,
        [animal.prevLocation.lat, animal.prevLocation.lng],
        [animal.location.lat, animal.location.lng]
      ].slice(-20)) // Keep only last 10 segments (20 points)
    }
  }, [animal.location])
  
  return (
    <Polyline 
      positions={path} 
      color={getAnimalColor(animal.species)}
      weight={2}
      opacity={0.6}
    />
  )
}

const WildlifeMap = () => {
  const [animals, setAnimals] = useState([])
  const [loading, setLoading] = useState(true)
  const [showPaths, setShowPaths] = useState(true)
  const [showCriticalOnly, setShowCriticalOnly] = useState(false)
  
  // Define colors for the legend
  const colors = {
    'Tiger': '#ff6b35',
    'Elephant': '#4a90e2',
    'Leopard': '#f5a623',
    'Rhinoceros': '#7ed321',
    'Sloth Bear': '#9013fe',
    'Gaur': '#bd10e0',
    'Nilgai': '#b8e986',
    'Blackbuck': '#50e3c2'
  }

  useEffect(() => {
    fetchAnimals()
    
    // Set up real-time updates and animal movement simulation
    const updateInterval = setInterval(fetchAnimals, 30000) // Update every 30 seconds
    const movementInterval = setInterval(simulateAnimalMovement, 5000) // Move animals every 5 seconds
    
    return () => {
      clearInterval(updateInterval)
      clearInterval(movementInterval)
    }
  }, [])

  const fetchAnimals = async () => {
    try {
      // Comment out API call for now since backend is not running
      // const response = await axios.get('/api/animals')
      // const fetchedAnimals = response.data.data || response.data // support both formats
      // 
      // // Add speed and previous location tracking if not present
      // const enhancedAnimals = fetchedAnimals.map(animal => ({
      //   ...animal,
      //   speed: animal.speed || 0,
      //   prevLocation: animal.prevLocation || null,
      //   prevTimestamp: animal.prevTimestamp || null
      // }))
      // 
      // setAnimals(enhancedAnimals)
      
      // Use mock data directly
      setAnimals(mockAnimals)
    } catch (error) {
      console.error('Error fetching animals:', error)
      // Use mock data if API fails
      setAnimals(mockAnimals)
    } finally {
      setLoading(false)
    }
  }
  
  // Calculate distance between two coordinates in kilometers
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371 // Radius of the earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLon = (lon2 - lon1) * Math.PI / 180
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    return R * c // Distance in km
  }
  
  // Simulate animal movement and calculate speed
  const simulateAnimalMovement = () => {
    setAnimals(prevAnimals => {
      return prevAnimals.map(animal => {
        // Store previous location and timestamp
        const prevLocation = { ...animal.location }
        const prevTimestamp = animal.lastSeen
        
        // Generate small random movement (0.001 degrees is roughly 100m)
        const latChange = (Math.random() - 0.5) * 0.002
        const lngChange = (Math.random() - 0.5) * 0.002
        
        // Update location
        const newLocation = { 
          lat: animal.location.lat + latChange,
          lng: animal.location.lng + lngChange 
        }
        
        // Calculate time difference in hours
        const currentTime = new Date()
        const lastTime = new Date(prevTimestamp || currentTime)
        const timeDiff = (currentTime - lastTime) / (1000 * 60 * 60) // hours
        
        // Calculate speed in km/h if we have previous data
        let speed = 0
        if (prevTimestamp && prevLocation) {
          const distance = calculateDistance(
            prevLocation.lat, prevLocation.lng,
            newLocation.lat, newLocation.lng
          )
          speed = timeDiff > 0 ? distance / timeDiff : 0
        }
        
        return {
          ...animal,
          location: newLocation,
          lastSeen: currentTime.toISOString(),
          prevLocation: prevLocation,
          prevTimestamp: prevTimestamp,
          speed: parseFloat(speed.toFixed(2))
        }
      })
    })
  }

  // Mock data for Indian wildlife demonstration
  const mockAnimals = [
    {
      _id: '1',
      name: 'Shere',
      species: 'Tiger',
      location: { lat: 26.0176, lng: 78.3718 }, // Bandhavgarh National Park
      lastSeen: new Date().toISOString(),
      status: 'active',
      health: 'good',
      speed: 0,
      prevLocation: null,
      prevTimestamp: null
    },
    {
      _id: '2',
      name: 'Raja',
      species: 'Elephant',
      location: { lat: 11.6854, lng: 76.5349 }, // Bandipur National Park
      lastSeen: new Date().toISOString(),
      status: 'active',
      health: 'good',
      speed: 0,
      prevLocation: null,
      prevTimestamp: null
    },
    {
      _id: '3',
      name: 'Bagheera',
      species: 'Leopard',
      location: { lat: 19.9769, lng: 79.3016 }, // Tadoba Andhari Tiger Reserve
      lastSeen: new Date().toISOString(),
      status: 'active',
      health: 'monitoring',
      speed: 0,
      prevLocation: null,
      prevTimestamp: null
    },
    {
      _id: '4',
      name: 'Kaavu',
      species: 'Rhinoceros',
      location: { lat: 26.6350, lng: 93.4116 }, // Kaziranga National Park
      lastSeen: new Date().toISOString(),
      status: 'active',
      health: 'good',
      speed: 0,
      prevLocation: null,
      prevTimestamp: null
    },
    {
      _id: '5',
      name: 'Bhalu',
      species: 'Sloth Bear',
      location: { lat: 17.3434, lng: 81.6699 }, // Papikonda National Park
      lastSeen: new Date().toISOString(),
      status: 'active',
      health: 'good',
      speed: 0,
      prevLocation: null,
      prevTimestamp: null
    }
  ]

  if (loading) {
    return (
      <div className="map-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="spinner"></div>
      </div>
    )
  }
  
  // Add CSS styles for map controls and legend
  const mapStyles = `
    .map-controls {
      position: absolute;
      top: 10px;
      right: 10px;
      z-index: 1000;
      background: white;
      padding: 5px;
      border-radius: 4px;
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .path-toggle, .critical-toggle {
      padding: 5px 10px;
      background: #f0f0f0;
      border: 1px solid #ccc;
      border-radius: 4px;
      cursor: pointer;
      min-width: 90px;
      text-align: center;
    }
    
    .path-toggle.active, .critical-toggle.active {
      background: #4a90e2;
      color: white;
      border-color: #2a70c2;
    }
    
    .critical-toggle.active {
      background: #e24a4a;
      border-color: #c22a2a;
    }
    
    .map-legend {
      position: absolute;
      bottom: 20px;
      right: 10px;
      z-index: 1000;
      background: white;
      padding: 10px;
      border-radius: 4px;
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);
      min-width: 150px;
      max-width: 200px;
    }
    
    .map-legend h4 {
      margin-top: 0;
      margin-bottom: 8px;
      font-size: 14px;
    }
    
    .map-legend ul {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    
    .map-legend li {
      display: flex;
      align-items: center;
      margin-bottom: 5px;
      font-size: 12px;
    }
    
    .legend-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      margin-right: 5px;
      border: 1px solid rgba(0,0,0,0.2);
    }
    
    @keyframes pulse {
      0% {
        box-shadow: 0 0 0 0 rgba(255, 0, 0, 0.7);
      }
      70% {
        box-shadow: 0 0 0 10px rgba(255, 0, 0, 0);
      }
      100% {
        box-shadow: 0 0 0 0 rgba(255, 0, 0, 0);
      }
    }
    
    .critical-animal-pulse {
      animation: pulse 1.5s infinite;
    }
  `

  // Filter animals based on critical status if needed
  const displayedAnimals = showCriticalOnly 
    ? animals.filter(animal => animal.health === 'critical')
    : animals;
    
  return (
    <div className="map-container">
      <style>{mapStyles}</style>
      <div className="map-controls">
        <button 
          onClick={() => setShowPaths(!showPaths)}
          className={`path-toggle ${showPaths ? 'active' : ''}`}
        >
          {showPaths ? 'Hide Paths' : 'Show Paths'}
        </button>
        <button
          onClick={() => setShowCriticalOnly(!showCriticalOnly)}
          className={`critical-toggle ${showCriticalOnly ? 'active' : ''}`}
        >
          {showCriticalOnly ? 'Show All Animals' : 'Critical Animals Only'}
        </button>
      </div>
      
      <div className="map-legend">
        <h4>Wildlife Species</h4>
        <ul>
          {Object.entries(colors).map(([species, color]) => (
            <li key={species}>
              <span className="legend-dot" style={{ backgroundColor: color }}></span>
              {species}
            </li>
          ))}
        </ul>
      </div>
      
      <MapContainer
        center={[20.5937, 78.9629]} // Center on India
        zoom={5} // Zoom out to show more of India
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {displayedAnimals.map((animal) => (
          <React.Fragment key={animal._id}>
            {showPaths && <AnimalTracker animal={animal} />}
            <Marker
              position={[animal.location.lat, animal.location.lng]}
              icon={createAnimalIcon(animal.species, animal.health)}
            >
            <Popup>
              <div style={{ minWidth: '200px' }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#2d5a27' }}>
                  {animal.name}
                </h3>
                <p><strong>Species:</strong> {animal.species}</p>
                <p><strong>Status:</strong> 
                  <span className={`status status-${animal.status}`}>
                    {animal.status}
                  </span>
                </p>
                <p><strong>Health:</strong> 
                  <span className={`status ${
                    animal.health === 'good' ? 'status-active' : 
                    animal.health === 'monitoring' ? 'status-warning' : 'status-inactive'
                  }`}>
                    {animal.health}
                  </span>
                </p>
                <p><strong>Speed:</strong> {animal.speed} km/h</p>
                <p><strong>Last Seen:</strong> {new Date(animal.lastSeen).toLocaleString()}</p>
              </div>
            </Popup>
          </Marker>
          </React.Fragment>
        ))}
      </MapContainer>
    </div>
  )
}

export default WildlifeMap