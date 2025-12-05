// routes/authRoutes.js
const express = require("express");
const router = express.Router();

const { register, login } = require("../controllers/authController");
const validate = require("../middleware/validateMiddleware");

// Register
router.post(
    "/register",
    validate({
        name: { required: true },
        email: { required: true },
        password: { required: true }
    }),
    register
);

// Login
router.post(
    "/login",
    validate({
        email: { required: true },
        password: { required: true }
    }),
    login
);

module.exports = router;
