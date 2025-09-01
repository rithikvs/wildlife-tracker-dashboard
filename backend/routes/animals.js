const express = require('express')
const Animal = require('../models/Animal')
const { protect, authorize, optionalAuth } = require('../middleware/auth')

const router = express.Router()

// @desc    Get all animals
// @route   GET /api/animals
// @access  Public (with optional auth for more details)
router.get('/', optionalAuth, async (req, res) => {
  try {
    const {
      species,
      status,
      health,
      page = 1,
      limit = 50,
      sort = '-lastSeen'
    } = req.query

    // Build query
    const query = {}
    if (species) query.species = species
    if (status) query.status = status
    if (health) query.health = health

    // Execute query
    const animals = await Animal.find(query)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('createdBy', 'name email')

    // Get total count for pagination
    const total = await Animal.countDocuments(query)

    // If not authenticated, limit the data returned
    let responseData = animals
    if (!req.user) {
      responseData = animals.map(animal => ({
        _id: animal._id,
        name: animal.name,
        species: animal.species,
        location: animal.location,
        status: animal.status,
        health: animal.health,
        lastSeen: animal.lastSeen
      }))
    }

    res.json({
      success: true,
      count: animals.length,
      total,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      },
      data: responseData
    })
  } catch (error) {
    console.error('Get animals error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error'
    })
  }
})

// @desc    Get dashboard statistics
// @route   GET /api/animals/dashboard-stats
// @access  Public
router.get('/dashboard-stats', async (req, res) => {
  try {
    const totalAnimals = await Animal.countDocuments()
    const activeAnimals = await Animal.countDocuments({ status: 'active' })
    const healthyAnimals = await Animal.countDocuments({ health: 'good' })
    
    const alertsCount = await Animal.aggregate([
      { $unwind: '$alerts' },
      { $match: { 'alerts.isResolved': false } },
      { $count: 'total' }
    ])

    res.json({
      success: true,
      totalAnimals,
      activeAnimals,
      healthyAnimals,
      alertsCount: alertsCount[0]?.total || 0
    })
  } catch (error) {
    console.error('Get dashboard stats error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error'
    })
  }
})

// @desc    Get single animal
// @route   GET /api/animals/:id
// @access  Public (limited data) / Private (full data)
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id)
      .populate('createdBy', 'name email')

    if (!animal) {
      return res.status(404).json({
        success: false,
        message: 'Animal not found'
      })
    }

    // If not authenticated, limit the data returned
    let responseData = animal
    if (!req.user) {
      responseData = {
        _id: animal._id,
        name: animal.name,
        species: animal.species,
        location: animal.location,
        status: animal.status,
        health: animal.health,
        lastSeen: animal.lastSeen
      }
    }

    res.json({
      success: true,
      data: responseData
    })
  } catch (error) {
    console.error('Get animal error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error'
    })
  }
})

// @desc    Create a new animal
// @route   POST /api/animals
// @access  Private (Admin only)
router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const animalData = {
      ...req.body,
      createdBy: req.user.id
    }

    const animal = await Animal.create(animalData)
    
    // Emit real-time update
    const io = req.app.get('io')
    io.emit('animalAdded', animal)

    res.status(201).json({
      success: true,
      data: animal
    })
  } catch (error) {
    console.error('Create animal error:', error)
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to create animal'
    })
  }
})

// @desc    Update animal
// @route   PUT /api/animals/:id
// @access  Private (Admin only)
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id)

    if (!animal) {
      return res.status(404).json({
        success: false,
        message: 'Animal not found'
      })
    }

    // Update fields
    Object.keys(req.body).forEach(key => {
      if (req.body[key] !== undefined) {
        animal[key] = req.body[key]
      }
    })

    await animal.save()

    // Emit real-time update
    const io = req.app.get('io')
    io.emit('animalUpdated', animal)

    res.json({
      success: true,
      data: animal
    })
  } catch (error) {
    console.error('Update animal error:', error)
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to update animal'
    })
  }
})

// @desc    Delete animal
// @route   DELETE /api/animals/:id
// @access  Private (Admin only)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id)

    if (!animal) {
      return res.status(404).json({
        success: false,
        message: 'Animal not found'
      })
    }

    await animal.deleteOne()

    // Emit real-time update
    const io = req.app.get('io')
    io.emit('animalDeleted', { id: req.params.id })

    res.json({
      success: true,
      message: 'Animal deleted successfully'
    })
  } catch (error) {
    console.error('Delete animal error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error'
    })
  }
})

// @desc    Update animal location
// @route   PUT /api/animals/:id/location
// @access  Private (Admin only)
router.put('/:id/location', protect, authorize('admin'), async (req, res) => {
  try {
    const { lat, lng } = req.body

    if (!lat || !lng) {
      return res.status(400).json({
        success: false,
        message: 'Latitude and longitude are required'
      })
    }

    const animal = await Animal.findById(req.params.id)

    if (!animal) {
      return res.status(404).json({
        success: false,
        message: 'Animal not found'
      })
    }

    animal.location = { lat, lng }
    await animal.save()

    // Emit real-time location update
    const io = req.app.get('io')
    io.emit('locationUpdate', {
      animalId: animal._id,
      location: animal.location,
      timestamp: animal.lastSeen
    })

    res.json({
      success: true,
      data: animal
    })
  } catch (error) {
    console.error('Update location error:', error)
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to update location'
    })
  }
})

// @desc    Get animal statistics
// @route   GET /api/animals/stats
// @access  Public
router.get('/stats', async (req, res) => {
  try {
    // Species count
    const speciesStats = await Animal.aggregate([
      {
        $group: {
          _id: '$species',
          count: { $sum: 1 },
          active: {
            $sum: { $cond: [{ $eq: ['$status', 'active'] }, 1, 0] }
          },
          monitoring: {
            $sum: { $cond: [{ $eq: ['$health', 'monitoring'] }, 1, 0] }
          }
        }
      },
      {
        $project: {
          species: '$_id',
          count: 1,
          active: 1,
          monitoring: 1,
          _id: 0
        }
      },
      { $sort: { count: -1 } }
    ])

    // Health status distribution
    const healthStats = await Animal.aggregate([
      {
        $group: {
          _id: '$health',
          value: { $sum: 1 }
        }
      },
      {
        $project: {
          name: '$_id',
          value: 1,
          _id: 0
        }
      }
    ])

    // Overall stats
    const totalAnimals = await Animal.countDocuments()
    const activeAnimals = await Animal.countDocuments({ status: 'active' })
    const healthyAnimals = await Animal.countDocuments({ health: 'good' })
    const alertsCount = await Animal.aggregate([
      { $unwind: '$alerts' },
      { $match: { 'alerts.isResolved': false } },
      { $count: 'total' }
    ])

    res.json({
      success: true,
      data: {
        speciesCount: speciesStats,
        healthStatus: healthStats,
        overview: {
          totalAnimals,
          activeAnimals,
          healthyAnimals,
          alertsCount: alertsCount[0]?.total || 0
        }
      }
    })
  } catch (error) {
    console.error('Get stats error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error'
    })
  }
})



// @desc    Add alert to animal
// @route   POST /api/animals/:id/alerts
// @access  Private (Admin only)
router.post('/:id/alerts', protect, authorize('admin'), async (req, res) => {
  try {
    const { type, message, severity } = req.body
    
    const animal = await Animal.findById(req.params.id)
    
    if (!animal) {
      return res.status(404).json({
        success: false,
        message: 'Animal not found'
      })
    }

    await animal.addAlert(type, message, severity)

    // Emit real-time alert
    const io = req.app.get('io')
    io.emit('newAlert', {
      animalId: animal._id,
      animalName: animal.name,
      alert: animal.alerts[animal.alerts.length - 1]
    })

    res.status(201).json({
      success: true,
      data: animal
    })
  } catch (error) {
    console.error('Add alert error:', error)
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to add alert'
    })
  }
})

module.exports = router