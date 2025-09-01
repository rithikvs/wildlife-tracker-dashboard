const User = require('../models/User')

const createAdminUser = async () => {
  try {
    // Check if admin user already exists
    const existingAdmin = await User.findOne({ 
      email: process.env.ADMIN_EMAIL || 'admin@wildlife.com' 
    })

    if (existingAdmin) {
      console.log('Admin user already exists')
      return
    }

    // Create admin user
    const adminUser = await User.create({
      name: process.env.ADMIN_NAME || 'System Administrator',
      email: process.env.ADMIN_EMAIL || 'admin@wildlife.com',
      password: process.env.ADMIN_PASSWORD || 'admin123',
      role: 'admin'
    })

    console.log('Admin user created successfully:')
    console.log(`Email: ${adminUser.email}`)
    console.log(`Password: ${process.env.ADMIN_PASSWORD || 'admin123'}`)
    console.log('Please change the default password after first login')

    // Researcher login has been removed

  } catch (error) {
    console.error('Error creating admin user:', error.message)
  }
}

module.exports = { createAdminUser }