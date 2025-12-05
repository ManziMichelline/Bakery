// routes/reportRoutes.js
const express = require("express");
const router = express.Router();

const {
    salesReport,
    inventoryReport
} = require("../controllers/reportController");

const auth = require("../middleware/authMiddleware");

// Admin-only reports
router.get("/sales", auth(["admin"]), salesReport);
router.get("/inventory", auth(["admin"]), inventoryReport);

module.exports = router;
