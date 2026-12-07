require('dotenv').config()

const cors = require('cors')
const express = require('express')
const connectDatabase = require('./config/database')

const app = express()
const PORT = process.env.PORT || 5000

// Middleware runs before our routes. It makes JSON request bodies readable and
// permits the React development server to call this API.
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'Notes API is running' })
})

const startServer = async () => {
  await connectDatabase()

  app.listen(PORT, () => {
    console.log(`API server listening on http://localhost:${PORT}`)
  })
}

startServer()
