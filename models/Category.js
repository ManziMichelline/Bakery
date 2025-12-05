// models/Category.js
const db = require("../config/db");

const Category = {

    create: async (name) => db.query("INSERT INTO categories (name) VALUES (?)", [name]),

    getAll: async () => {
        const [rows] = await db.query("SELECT * FROM categories");
        return rows;
    },

    findById: async (id) => {
        const [rows] = await db.query("SELECT * FROM categories WHERE id=?", [id]);
        return rows[0];
    }

};

module.exports = Category;
