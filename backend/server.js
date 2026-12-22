
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import githubRoutes from "./routes/github.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Health endpoint
app.get("/api/health", (req, res) => {
    res.json({
        message: "ResumeGirll backend is running!"
    });
});

// GitHub endpoints
app.use("/api/github", githubRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
