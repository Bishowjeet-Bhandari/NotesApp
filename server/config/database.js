const mongoose = require('mongoose')

const connectDatabase = async () => {
  const connectionString = process.env.MONGODB_URI

  // Keeping the API runnable before Atlas is configured lets us validate the
  // frontend/backend connection during this first phase.
  if (!connectionString) {
    console.warn('MONGODB_URI is not set; starting without a database connection.')
    return
  }

  try {
    await mongoose.connect(connectionString)
    console.log('Connected to MongoDB')
  } catch (error) {
    console.error('MongoDB connection failed:', error.message)
    process.exit(1)
  }
}

module.exports = connectDatabase
