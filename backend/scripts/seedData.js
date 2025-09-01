const mongoose = require('mongoose')
const Animal = require('../models/Animal')
const User = require('../models/User')
require('dotenv').config()

// Sample animal data
const sampleAnimals = [
  {
    name: 'Leo',
    species: 'Lion',
    location: { lat: -1.2921, lng: 36.8219 },
    status: 'active',
    health: 'good',
    age: 5,
    gender: 'male',
    weight: 190,
    notes: 'Alpha male of the pride, very territorial'
  },
  {
    name: 'Nala',
    species: 'Lion',
    location: { lat: -1.2851, lng: 36.8189 },
    status: 'active',
    health: 'good',
    age: 4,
    gender: 'female',
    weight: 130,
    notes: 'Lioness with two cubs'
  },
  {
    name: 'Dumbo',
    species: 'Elephant',
    location: { lat: -1.3021, lng: 36.8319 },
    status: 'active',
    health: 'good',
    age: 12,
    gender: 'male',
    weight: 4500,
    notes: 'Large bull elephant, leader of the herd'
  },
  {
    name: 'Ella',
    species: 'Elephant',
    location: { lat: -1.3001, lng: 36.8299 },
    status: 'active',
    health: 'monitoring',
    age: 8,
    gender: 'female',
    weight: 3200,
    notes: 'Pregnant female, due in 3 months'
  },
  {
    name: 'Stretch',
    species: 'Giraffe',
    location: { lat: -1.2821, lng: 36.8419 },
    status: 'active',
    health: 'monitoring',
    age: 6,
    gender: 'male',
    weight: 1200,
    notes: 'Tallest giraffe in the area, minor injury on left leg'
  },
  {
    name: 'Grace',
    species: 'Giraffe',
    location: { lat: -1.2801, lng: 36.8399 },
    status: 'active',
    health: 'good',
    age: 4,
    gender: 'female',
    weight: 900,
    notes: 'Young female, very active'
  },
  {
    name: 'Stripes',
    species: 'Zebra',
    location: { lat: -1.3121, lng: 36.8119 },
    status: 'inactive',
    health: 'critical',
    age: 3,
    gender: 'male',
    weight: 350,
    notes: 'Injured in territorial fight, under medical care'
  },
  {
    name: 'Ziggy',
    species: 'Zebra',
    location: { lat: -1.3101, lng: 36.8099 },
    status: 'active',
    health: 'good',
    age: 2,
    gender: 'female',
    weight: 280,
    notes: 'Young mare, very energetic'
  },
  {
    name: 'Thunder',
    species: 'Rhino',
    location: { lat: -1.2721, lng: 36.8519 },
    status: 'active',
    health: 'good',
    age: 15,
    gender: 'male',
    weight: 2300,
    notes: 'Mature bull, excellent horn development'
  },
  {
    name: 'Shadow',
    species: 'Leopard',
    location: { lat: -1.2621, lng: 36.8619 },
    status: 'active',
    health: 'good',
    age: 7,
    gender: 'female',
    weight: 60,
    notes: 'Elusive female, excellent hunter'
  },
  {
    name: 'Storm',
    species: 'Buffalo',
    location: { lat: -1.3221, lng: 36.8019 },
    status: 'active',
    health: 'good',
    age: 9,
    gender: 'male',
    weight: 750,
    notes: 'Herd leader, very protective'
  },
  {
    name: 'Flash',
    species: 'Cheetah',
    location: { lat: -1.2521, lng: 36.8719 },
    status: 'active',
    health: 'monitoring',
    age: 4,
    gender: 'female',
    weight: 45,
    notes: 'Fastest recorded speed: 112 km/h, slight limp'
  }
]

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    console.log('Connected to MongoDB')

    // Clear existing data
    await Animal.deleteMany({})
    console.log('Cleared existing animal data')

    // Find admin user to associate with animals
    const adminUser = await User.findOne({ role: 'admin' })
    if (!adminUser) {
      console.log('No admin user found. Please run the server first to create admin user.')
      process.exit(1)
    }

    // Create animals one by one to ensure tracking IDs are generated
    const createdAnimals = []
    for (const animalData of sampleAnimals) {
      const animal = await Animal.create({
        ...animalData,
        createdBy: adminUser._id
      })
      createdAnimals.push(animal)
    }
    console.log(`Created ${createdAnimals.length} sample animals`)

    // Add some alerts to certain animals
    const animalWithAlerts = await Animal.findOne({ name: 'Ella' })
    if (animalWithAlerts) {
      await animalWithAlerts.addAlert(
        'health',
        'Pregnancy monitoring required - regular checkups needed',
        'medium'
      )
    }

    const injuredAnimal = await Animal.findOne({ name: 'Stripes' })
    if (injuredAnimal) {
      await injuredAnimal.addAlert(
        'health',
        'Critical injury - immediate medical attention required',
        'critical'
      )
    }

    const monitoringAnimal = await Animal.findOne({ name: 'Flash' })
    if (monitoringAnimal) {
      await monitoringAnimal.addAlert(
        'health',
        'Slight limp observed - monitor movement patterns',
        'low'
      )
    }

    console.log('Added sample alerts')
    console.log('Database seeded successfully!')
    
  } catch (error) {
    console.error('Error seeding database:', error)
  } finally {
    mongoose.connection.close()
  }
}

// Run the seed function
seedDatabase()