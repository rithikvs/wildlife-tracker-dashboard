const mongoose = require('mongoose')

const locationSchema = new mongoose.Schema({
  lat: {
    type: Number,
    required: true,
    min: -90,
    max: 90
  },
  lng: {
    type: Number,
    required: true,
    min: -180,
    max: 180
  }
}, { _id: false })

const animalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide animal name'],
    trim: true,
    maxlength: [50, 'Name cannot be more than 50 characters']
  },
  species: {
    type: String,
    required: [true, 'Please provide species'],
    enum: [
      'Lion', 'Elephant', 'Giraffe', 'Zebra', 'Rhino', 
      'Leopard', 'Buffalo', 'Cheetah', 'Hippo', 'Crocodile'
    ]
  },
  trackingId: {
    type: String,
    unique: true
  },
  location: {
    type: locationSchema,
    required: true
  },
  locationHistory: [{
    location: locationSchema,
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  status: {
    type: String,
    enum: ['active', 'inactive', 'lost'],
    default: 'active'
  },
  health: {
    type: String,
    enum: ['good', 'monitoring', 'critical'],
    default: 'good'
  },
  age: {
    type: Number,
    min: 0
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'unknown'],
    default: 'unknown'
  },
  weight: {
    type: Number,
    min: 0
  },
  lastSeen: {
    type: Date,
    default: Date.now
  },
  notes: {
    type: String,
    maxlength: [500, 'Notes cannot be more than 500 characters']
  },
  alerts: [{
    type: {
      type: String,
      enum: ['health', 'location', 'behavior', 'equipment']
    },
    message: String,
    severity: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium'
    },
    isResolved: {
      type: Boolean,
      default: false
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
})

// Index for geospatial queries
animalSchema.index({ 'location.lat': 1, 'location.lng': 1 })
animalSchema.index({ species: 1, status: 1 })
animalSchema.index({ trackingId: 1 })

// Pre-save middleware to update lastSeen when location changes
animalSchema.pre('save', function(next) {
  if (this.isModified('location')) {
    this.lastSeen = new Date()
    
    // Add to location history
    this.locationHistory.push({
      location: this.location,
      timestamp: new Date()
    })
    
    // Keep only last 100 location records
    if (this.locationHistory.length > 100) {
      this.locationHistory = this.locationHistory.slice(-100)
    }
  }
  next()
})

// Generate tracking ID before saving
animalSchema.pre('save', async function(next) {
  if (!this.trackingId) {
    const count = await this.constructor.countDocuments()
    this.trackingId = `TRK${String(count + 1).padStart(4, '0')}`
  }
  next()
})

// Virtual for active alerts
animalSchema.virtual('activeAlerts').get(function() {
  return this.alerts.filter(alert => !alert.isResolved)
})

// Method to add alert
animalSchema.methods.addAlert = function(type, message, severity = 'medium') {
  this.alerts.push({
    type,
    message,
    severity,
    createdAt: new Date()
  })
  return this.save()
}

// Method to resolve alert
animalSchema.methods.resolveAlert = function(alertId) {
  const alert = this.alerts.id(alertId)
  if (alert) {
    alert.isResolved = true
    return this.save()
  }
  return Promise.reject(new Error('Alert not found'))
}

module.exports = mongoose.model('Animal', animalSchema)