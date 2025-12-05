// routes/inventoryRoutes.js
const express = require("express");
const router = express.Router();

const {
    getInventory,
    updateInventory,
    getInventoryLogs
} = require("../controllers/inventoryController");

const auth = require("../middleware/authMiddleware");

// Admin inventory routes
router.get("/", auth(["admin"]), getInventory);
router.put("/update/:id", auth(["admin"]), updateInventory);
router.get("/logs/:id", auth(["admin"]), getInventoryLogs);

module.exports = router;
