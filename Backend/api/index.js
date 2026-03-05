import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.json({
    message: "Ajith AI Server Running 🚀"
  });
});

export default app;