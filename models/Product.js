// models/Product.js
const db = require("../config/db");

const Product = {

    create: async (name, category_id, price, quantity, description) =>
        db.query(
            "INSERT INTO products (name, category_id, price, quantity, description) VALUES (?, ?, ?, ?, ?)",
            [name, category_id, price, quantity, description]
        ),

    getAll: async () => {
        const [rows] = await db.query("SELECT * FROM products");
        return rows;
    },

    findById: async (id) => {
        const [rows] = await db.query("SELECT * FROM products WHERE id=?", [id]);
        return rows[0];
    },

    update: async (id, name, category_id, price, quantity, description) =>
        db.query(
            "UPDATE products SET name=?, category_id=?, price=?, quantity=?, description=? WHERE id=?",
            [name, category_id, price, quantity, description, id]
        ),

    delete: async (id) => db.query("DELETE FROM products WHERE id=?", [id]),

    search: async (query) => db.query(query)
};

module.exports = Product;
