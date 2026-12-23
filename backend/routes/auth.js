const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../db");

const router = express.Router();

// Student and staff login API
router.post("/login", (req, res) => {
    const { login_id, password } = req.body;

    // Check whether login fields are provided
    if (!login_id || !password) {
        return res.status(400).json({
            success: false,
            message: "Login ID and password are required",
        });
    }

    // Find the account in the database
    const sql = "SELECT * FROM users WHERE login_id = ? AND is_active = TRUE";

    db.query(sql, [login_id], async (error, results) => {
        if (error) {
            return res.status(500).json({
                success: false,
                message: "Database error",
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid login ID or password",
            });
        }

        const user = results[0];

        // Verify the password
        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid login ID or password",
            });
        }

        // Create a login token
        const token = jwt.sign(
            {
                id: user.id,
                role: user.role,
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        // Send successful login response
        res.json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user.id,
                full_name: user.full_name,
                role: user.role,
            },
        });
    });
});

module.exports = router;