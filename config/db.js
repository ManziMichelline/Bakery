// config/db.js
const mysql = require("mysql2/promise");

// Create MySQL connection pool
const pool = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASS || "",
    database: process.env.DB_NAME || "xm_bakeries",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test the connection
(async () => {
    try {
        const connection = await pool.getConnection();
        console.log("✅ MySQL Connected Successfully");
        connection.release();
    } catch (error) {
        console.error("❌ MySQL Connection Failed:", error.message);
    }
})();

module.exports = pool;
