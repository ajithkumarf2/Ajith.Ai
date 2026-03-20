import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { clerkMiddleware, requireAuth } from '@clerk/express'
import aiRouter from './routes/aiRoutes.js'
import connectCloudinary from './configs/cloudinary.js'
import userRouter from './routes/userRoutes.js'

//Install express
const app = express()
// Force reload on tool change

//Connect Cloudinary
await connectCloudinary()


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

//Create Port
const PORT = process.env.PORT || 3000;

//Run port in terminal
app.listen(PORT, () => {
    console.log('Server is running on port', PORT)
})

export default app;