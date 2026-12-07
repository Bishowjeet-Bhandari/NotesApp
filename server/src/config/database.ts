import mongoose from 'mongoose'

const connectDatabase = async (): Promise<void> => {
  const connectionString = process.env.MONGODB_URI

  if (!connectionString) {
    console.warn('MONGODB_URI is not set; starting without a database connection.')
    return
  }

  try {
    await mongoose.connect(connectionString)
    console.log('Connected to MongoDB')
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown connection error'
    console.error('MongoDB connection failed:', message)
    process.exit(1)
  }
}

export default connectDatabase
