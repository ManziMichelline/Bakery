// models/OrderItem.js
const db = require("../config/db");

const OrderItem = {

    create: async (orderId, productId, price, quantity) =>
        db.query(
            "INSERT INTO order_items (order_id, product_id, price, quantity) VALUES (?, ?, ?, ?)",
            [orderId, productId, price, quantity]
        ),

    getItemsByOrderId: async (orderId) => {
        const [rows] = await db.query("SELECT * FROM order_items WHERE order_id=?", [orderId]);
        return rows;
    }

};

module.exports = OrderItem;
