import express from "express";
import cors from "cors";
import "dotenv/config";
import { clerkMiddleware, requireAuth } from "@clerk/express";

import aiRouter from "../routes/aiRoutes.js";
import userRouter from "../routes/userRoutes.js";
import connectCloudinary from "../configs/cloudinary.js";

const app = express();

// connect cloudinary
await connectCloudinary();

app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());

app.get("/", (req, res) => {
  res.send("AI Server Running 🚀");
});

// protected routes
app.use(requireAuth());

app.use("/api/ai", aiRouter);
app.use("/api/user", userRouter);

export default (req, res) => {
  return app(req, res);
};