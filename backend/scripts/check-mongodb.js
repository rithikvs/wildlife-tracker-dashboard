const mongoose = require('mongoose')
require('dotenv').config()

const checkMongoDBConnection = async () => {
  try {
    console.log('Attempting to connect to MongoDB...')
    console.log(`URI: ${process.env.MONGODB_URI}`)
    
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    
    console.log('✅ Successfully connected to MongoDB!')
    console.log('Database name:', mongoose.connection.db.databaseName)
    
    // Check if collections exist
    const collections = await mongoose.connection.db.listCollections().toArray()
    console.log('\nCollections in database:')
    collections.forEach(collection => {
      console.log(`- ${collection.name}`)
    })
    
    console.log('\nMongoDB connection is working properly.')
  } catch (error) {
    console.error('❌ Failed to connect to MongoDB:')
    console.error(error.message)
    console.log('\nPossible solutions:')
    console.log('1. Make sure MongoDB service is running')
    console.log('2. Check if the connection string in .env file is correct')
    console.log('3. Verify MongoDB is listening on the default port (27017)')
  } finally {
    if (mongoose.connection.readyState === 1) {
      await mongoose.connection.close()
      console.log('Connection closed.')
    }
    process.exit(0)
  }
}

checkMongoDBConnection()