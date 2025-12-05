// models/Inventory.js
const db = require("../config/db");

const Inventory = {

    updateQuantity: async (productId, amount) =>
        db.query("UPDATE products SET quantity = quantity + ? WHERE id=?", [
            amount,
            productId
        ]),

    logChange: async (productId, amount, reason) =>
        db.query(
            "INSERT INTO inventory_logs (product_id, change_amount, reason, created_at) VALUES (?, ?, ?, NOW())",
            [productId, amount, reason]
        ),

    getLogs: async (productId) => {
        const [rows] = await db.query(
            "SELECT * FROM inventory_logs WHERE product_id=?",
            [productId]
        );
        return rows;
    },

    getAllInventory: async () => {
        const [rows] = await db.query("SELECT id, name, quantity FROM products");
        return rows;
    }
};

module.exports = Inventory;
