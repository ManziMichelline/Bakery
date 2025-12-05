// models/Order.js
const db = require("../config/db");

const Order = {

    createOrder: async (userId, total) => {
        const [result] = await db.query(
            "INSERT INTO orders (user_id, total_price, status, created_at) VALUES (?, ?, 'pending', NOW())",
            [userId, total]
        );
        return result.insertId;
    },

    getOrderByUser: async (userId) => {
        const [rows] = await db.query("SELECT * FROM orders WHERE user_id=?", [userId]);
        return rows;
    },

    updateStatus: async (orderId, status) =>
        db.query("UPDATE orders SET status=? WHERE id=?", [status, orderId]),
};

module.exports = Order;
