import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/database";
import authRoutes from "./routes/auth.routes";
import secretRoutes from "./routes/secret.routes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Database connection
const start = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`✨ Server is running on port ${PORT}`);
  });
};

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/secrets", secretRoutes);

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Secret Letter API is running" });
});

start();

export default app;
