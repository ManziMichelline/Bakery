// controllers/productController.js
const db = require("../config/db");

exports.addProduct = async (req, res) => {
    try {
        const { name, category_id, price, quantity, description } = req.body;

        await db.query(
            "INSERT INTO products (name, category_id, price, quantity, description) VALUES (?, ?, ?, ?, ?)",
            [name, category_id, price, quantity, description]
        );

        res.status(201).json({ message: "Product added" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.getProducts = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM products");
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.getProductById = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM products WHERE id = ?", [req.params.id]);
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.updateProduct = async (req, res) => {
    try {
        const { name, category_id, price, quantity, description } = req.body;

        await db.query(
            "UPDATE products SET name=?, category_id=?, price=?, quantity=?, description=? WHERE id=?",
            [name, category_id, price, quantity, description, req.params.id]
        );

        res.json({ message: "Product updated" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.deleteProduct = async (req, res) => {
    try {
        await db.query("DELETE FROM products WHERE id=?", [req.params.id]);
        res.json({ message: "Product deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


exports.searchProducts = async (req, res) => {
    try {
        const { name, category, minPrice, maxPrice, quantity } = req.query;

        let sql = `SELECT * FROM products WHERE 1=1`;

        if (name) sql += ` AND name LIKE '%${name}%'`;
        if (category) sql += ` AND category_id=${category}`;
        if (minPrice) sql += ` AND price>=${minPrice}`;
        if (maxPrice) sql += ` AND price<=${maxPrice}`;
        if (quantity) sql += ` AND quantity>=${quantity}`;

        const [rows] = await db.query(sql);
        res.json(rows);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
