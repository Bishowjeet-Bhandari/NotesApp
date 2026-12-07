import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import connectDatabase from './config/database'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())

app.get('/api/health', (_request, response) => {
  response.status(200).json({ message: 'Notes API is running' })
})

const startServer = async (): Promise<void> => {
  await connectDatabase()

  app.listen(PORT, () => {
    console.log(`API server listening on http://localhost:${PORT}`)
  })
}

void startServer()
