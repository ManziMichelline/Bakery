// controllers/inventoryController.js
const db = require("../config/db");

exports.getInventory = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT id, name, quantity FROM products");
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.updateInventory = async (req, res) => {
    try {
        const { amount, reason } = req.body;

        await db.query(
            "UPDATE products SET quantity = quantity + ? WHERE id = ?",
            [amount, req.params.id]
        );

        await db.query(
            "INSERT INTO inventory_logs (product_id, change_amount, reason, created_at) VALUES (?, ?, ?, NOW())",
            [req.params.id, amount, reason || "manual_update"]
        );

        res.json({ message: "Inventory updated" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.getInventoryLogs = async (req, res) => {
    try {
        const [logs] = await db.query("SELECT * FROM inventory_logs WHERE product_id=?", [
            req.params.id
        ]);
        res.json(logs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
