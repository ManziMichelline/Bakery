// routes/orderRoutes.js
const express = require("express");
const router = express.Router();

const {
    createOrder,
    getMyOrders,
    updateOrderStatus
} = require("../controllers/orderController");

const auth = require("../middleware/authMiddleware");

// Customer creates an order
router.post("/", auth(), createOrder);

// Customer views own orders
router.get("/my", auth(), getMyOrders);

// Admin updates order status
router.put("/:id/status", auth(["admin"]), updateOrderStatus);

module.exports = router;
