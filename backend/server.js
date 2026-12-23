require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./db");
const authRoutes = require("./routes/auth");

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to CampusHub Backend!");
});

// Database test
app.get("/api/db-test", (req, res) => {
    db.query("SELECT 1", (error) => {
        if (error) {
            return res.status(500).json({
                success: false,
                message: "Database connection failed",
            });
        }

        res.json({
            success: true,
            message: "CampusHub Database is connected!",
        });
    });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`CampusHub server is running on port ${PORT}`);
});