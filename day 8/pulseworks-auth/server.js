import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// Your routes go here

const port = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
// Authentication routes
app.use("/api/auth", authRoutes);

// Connect AI routes
app.use("/api/ai", aiLimiter, aiRoutes);

// Start server
const portS = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});