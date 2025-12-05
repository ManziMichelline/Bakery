// controllers/orderController.js
const db = require("../config/db");

exports.createOrder = async (req, res) => {
    const { items } = req.body; // items = [{product_id, quantity}]
    const userId = req.user.id;

    try {
        let total = 0;

        for (const item of items) {
            const [prod] = await db.query("SELECT price FROM products WHERE id=?", [item.product_id]);
            total += prod[0].price * item.quantity;
        }

        const [orderResult] = await db.query(
            "INSERT INTO orders (user_id, total_price, status, created_at) VALUES (?, ?, 'pending', NOW())",
            [userId, total]
        );

        const orderId = orderResult.insertId;

        for (const item of items) {
            const [prod] = await db.query("SELECT price FROM products WHERE id=?", [item.product_id]);

            await db.query(
                "INSERT INTO order_items (order_id, product_id, price, quantity) VALUES (?, ?, ?, ?)",
                [orderId, item.product_id, prod[0].price, item.quantity]
            );

            await db.query(
                "UPDATE products SET quantity = quantity - ? WHERE id = ?",
                [item.quantity, item.product_id]
            );

            await db.query(
                "INSERT INTO inventory_logs (product_id, change_amount, reason, created_at) VALUES (?, ?, 'order', NOW())",
                [item.product_id, -item.quantity]
            );
        }

        res.status(201).json({ message: "Order placed", orderId });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.getMyOrders = async (req, res) => {
    try {
        const userId = req.user.id;
        const [orders] = await db.query("SELECT * FROM orders WHERE user_id=?", [userId]);
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;

        await db.query("UPDATE orders SET status=? WHERE id=?", [
            status,
            req.params.id
        ]);

        res.json({ message: "Order status updated" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
