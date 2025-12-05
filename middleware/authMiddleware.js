// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");

module.exports = (roles = []) => {
    return (req, res, next) => {
        try {
            const token = req.headers.authorization;

            if (!token) {
                return res.status(401).json({ message: "Access denied. No token provided." });
            }

            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;

            // If specific roles are required (e.g., admin)
            if (roles.length > 0 && !roles.includes(req.user.role)) {
                return res.status(403).json({ message: "Forbidden: insufficient permissions" });
            }

            next();
        } catch (error) {
            return res.status(400).json({ message: "Invalid token" });
        }
    };
};
