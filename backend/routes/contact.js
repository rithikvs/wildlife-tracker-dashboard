const express = require('express')
const Contact = require('../models/Contact')
const { protect, authorize } = require('../middleware/auth')

const router = express.Router()

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      })
    }

    // Create contact entry
    const contact = await Contact.create({
      name,
      email,
      subject,
      message
    })

    // Here you could add email notification logic
    // await sendNotificationEmail(contact)

    res.status(201).json({
      success: true,
      message: 'Your message has been sent successfully. We will get back to you soon.',
      data: {
        id: contact._id,
        name: contact.name,
        email: contact.email,
        subject: contact.subject,
        createdAt: contact.createdAt
      }
    })
  } catch (error) {
    console.error('Contact form error:', error)
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to send message'
    })
  }
})

// @desc    Get all contact messages
// @route   GET /api/contact
// @access  Private (Admin only)
router.get('/', protect, authorize('admin'), async (req, res) => {
  try {
    const {
      status,
      priority,
      page = 1,
      limit = 20,
      sort = '-createdAt'
    } = req.query

    // Build query
    const query = {}
    if (status) query.status = status
    if (priority) query.priority = priority

    // Execute query
    const contacts = await Contact.find(query)
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .populate('respondedBy', 'name email')

    // Get total count for pagination
    const total = await Contact.countDocuments(query)

    res.json({
      success: true,
      count: contacts.length,
      total,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      },
      data: contacts
    })
  } catch (error) {
    console.error('Get contacts error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error'
    })
  }
})

// @desc    Get single contact message
// @route   GET /api/contact/:id
// @access  Private (Admin only)
router.get('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id)
      .populate('respondedBy', 'name email')

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact message not found'
      })
    }

    res.json({
      success: true,
      data: contact
    })
  } catch (error) {
    console.error('Get contact error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error'
    })
  }
})

// @desc    Update contact message status
// @route   PUT /api/contact/:id
// @access  Private (Admin only)
router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const { status, priority, response } = req.body

    const contact = await Contact.findById(req.params.id)

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact message not found'
      })
    }

    // Update fields
    if (status) contact.status = status
    if (priority) contact.priority = priority
    if (response) {
      contact.response = response
      contact.respondedBy = req.user.id
      contact.respondedAt = new Date()
    }

    await contact.save()

    // Populate the respondedBy field for response
    await contact.populate('respondedBy', 'name email')

    res.json({
      success: true,
      data: contact
    })
  } catch (error) {
    console.error('Update contact error:', error)
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to update contact message'
    })
  }
})

// @desc    Delete contact message
// @route   DELETE /api/contact/:id
// @access  Private (Admin only)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id)

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contact message not found'
      })
    }

    await contact.deleteOne()

    res.json({
      success: true,
      message: 'Contact message deleted successfully'
    })
  } catch (error) {
    console.error('Delete contact error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error'
    })
  }
})

// @desc    Get contact statistics
// @route   GET /api/contact/stats
// @access  Private (Admin only)
router.get('/stats', protect, authorize('admin'), async (req, res) => {
  try {
    const totalMessages = await Contact.countDocuments()
    const newMessages = await Contact.countDocuments({ status: 'new' })
    const inProgressMessages = await Contact.countDocuments({ status: 'in-progress' })
    const resolvedMessages = await Contact.countDocuments({ status: 'resolved' })

    // Messages by priority
    const priorityStats = await Contact.aggregate([
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          priority: '$_id',
          count: 1,
          _id: 0
        }
      }
    ])

    // Recent messages (last 30 days)
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
    
    const recentMessages = await Contact.countDocuments({
      createdAt: { $gte: thirtyDaysAgo }
    })

    res.json({
      success: true,
      data: {
        overview: {
          totalMessages,
          newMessages,
          inProgressMessages,
          resolvedMessages,
          recentMessages
        },
        priorityDistribution: priorityStats
      }
    })
  } catch (error) {
    console.error('Get contact stats error:', error)
    res.status(500).json({
      success: false,
      message: 'Server error'
    })
  }
})

module.exports = router