import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { clerkMiddleware, requireAuth } from '@clerk/express'
import aiRouter from './routes/aiRoutes.js'
import connectCloudinary from './configs/cloudinary.js'
import userRouter from './routes/userRoutes.js'

const app = express()

// Connect Cloudinary
connectCloudinary().catch(console.error)

// Middleware
app.use(cors())
app.use(express.json())
app.use(clerkMiddleware())

// Test route
app.get('/', (req, res) => {
  res.send('Server is Live!')
})

// Protected Routes
app.use(requireAuth())
app.use('/api/ai', aiRouter)
app.use('/api/user', userRouter)

// ❌ REMOVE app.listen()

export default app