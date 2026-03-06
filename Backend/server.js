import express from "express"
import cors from "cors"
import "dotenv/config"
import { clerkMiddleware, requireAuth } from "@clerk/express"

import aiRouter from "./routes/aiRoutes.js"
import userRouter from "./routes/userRoutes.js"
import connectCloudinary from "./configs/cloudinary.js"

const app = express()

app.use(cors())
app.use(express.json())
app.use(clerkMiddleware())

// lazy cloudinary init
let cloudinaryConnected = false

async function init() {
  if (!cloudinaryConnected) {
    await connectCloudinary()
    cloudinaryConnected = true
  }
}

app.use(async (req, res, next) => {
  await init()
  next()
})

app.get("/", (req, res) => {
  res.send("Server is Live!")
})

// protected routes
app.use("/api/ai", requireAuth(), aiRouter)
app.use("/api/user", requireAuth(), userRouter)

export default app