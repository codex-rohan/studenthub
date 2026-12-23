const mysql = require("mysql2");

// Create a connection with MySQL
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "@ronproject2026",
    database: "campushub",
});

// Connect to MySQL
db.connect((error) => {
    if (error) {
        console.error("MySQL connection failed:", error);
        return;
    }

    console.log("Connected to CampusHub Database!");
});

// Export the connection
module.exports = db;