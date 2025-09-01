const mongoose = require('mongoose')
const Animal = require('../models/Animal')
require('dotenv').config()

const clearDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    console.log('Connected to MongoDB')

    // Drop the animals collection to remove all indexes
    await mongoose.connection.db.dropCollection('animals')
    console.log('Cleared animals collection')
    
  } catch (error) {
    console.error('Error clearing database:', error)
  } finally {
    mongoose.connection.close()
  }
}

clearDatabase()