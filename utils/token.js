// utils/token.js
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret_key";
const JWT_EXPIRES_IN = "1d"; // 24 hours

// Generate Access Token
exports.generateToken = (user) => {
    return jwt.sign(
        {
            id: user.id,
            role: user.role,
            username: user.username,
        },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
    );
};

// Verify Access Token
exports.verifyToken = (token) => {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch (err) {
        return null; // Token invalid/expired
    }
};

// Decode token without verifying signature
exports.decodeToken = (token) => {
    try {
        return jwt.decode(token);
    } catch (err) {
        return null;
    }
};
