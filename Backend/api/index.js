import express from "express"
import cors from "cors"
import "dotenv/config"
import { clerkMiddleware, requireAuth } from "@clerk/express"

import aiRouter from "../routes/aiRoutes.js"
import userRouter from "../routes/userRoutes.js"
import connectCloudinary from "../configs/cloudinary.js"

const app = express()

// CORS configuration - allow frontend domain
const corsOptions = {
  origin: process.env.NODE_ENV === 'production'
    ? process.env.FRONTEND_URL || 'https://ajith-ai.vercel.app'
    : '*',
  credentials: true,
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}

app.use(cors(corsOptions))
app.use(express.json())
app.use(clerkMiddleware())

// Connect cloudinary
try {
  await connectCloudinary()
  console.log('Cloudinary connected')
} catch (error) {
  console.error('Cloudinary error:', error.message)
}

app.get("/", (req, res) => {
  res.send("Server is Live!")
})

// protected routes
app.use("/api/ai", requireAuth(), aiRouter)
app.use("/api/user", requireAuth(), userRouter)

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err)
  res.status(500).json({ success: false, message: err.message })
})

// Only listen when running locally, not on Vercel
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log('Server is running on port', PORT)
  })
}

export default app;