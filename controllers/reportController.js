// controllers/reportController.js
const db = require("../config/db");

exports.salesReport = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT 
                o.id AS order_id,
                o.total_price,
                o.status,
                o.created_at,
                u.name AS customer
            FROM orders o
            JOIN users u ON o.user_id = u.id
            WHERE o.status = 'delivered'
        `);

        res.json(rows);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.inventoryReport = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT id, name, quantity 
            FROM products 
            ORDER BY quantity ASC
        `);

        res.json(rows);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
