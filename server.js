// server.js
require("dotenv").config();
const app = require("./app");
const db = require("./config/db");

const PORT = process.env.PORT || 5000;

// Test DB connection and start server
db.getConnection((err) => {
    if (err) {
        console.error("❌ Database connection failed:", err);
        process.exit(1);
    }

    console.log("✅ Connected to MySQL database.");

    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
});
