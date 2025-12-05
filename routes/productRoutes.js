// routes/productRoutes.js
const express = require("express");
const router = express.Router();

const {
    addProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    searchProducts
} = require("../controllers/productController");

const auth = require("../middleware/authMiddleware");

// Public routes
router.get("/", getProducts);
router.get("/search", searchProducts);
router.get("/:id", getProductById);

// Admin routes
router.post("/", auth(["admin"]), addProduct);
router.put("/:id", auth(["admin"]), updateProduct);
router.delete("/:id", auth(["admin"]), deleteProduct);

module.exports = router;
