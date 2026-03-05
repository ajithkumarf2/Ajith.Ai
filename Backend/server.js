import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { clerkMiddleware, requireAuth } from '@clerk/express'
import aiRouter from './routes/aiRoutes.js'
import connectCloudinary from './configs/cloudinary.js'
import userRouter from './routes/userRoutes.js'

//Install express
const app = express()

//Connect Cloudinary
connectCloudinary()

//Install middleware 
app.use(cors())
app.use(express.json())
app.use(clerkMiddleware())

//Routes (API call)
app.get('/', (req, res) => res.send('Server is Live!'))

//Protected Routes
app.use(requireAuth())
app.use('/api/ai', aiRouter)
app.use('/api/user', userRouter)

//Start server only in local dev (not on Vercel serverless)
if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log('Server is running on port', PORT)
    })
}

export default app;