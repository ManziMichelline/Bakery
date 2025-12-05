// middleware/validateMiddleware.js

module.exports = (rules) => {
    return (req, res, next) => {
        const errors = [];

        for (const field in rules) {
            const value = req.body[field];
            const rule = rules[field];

            if (rule.required && (value === undefined || value === "")) {
                errors.push(`${field} is required`);
            }

            if (rule.type && typeof value !== rule.type) {
                errors.push(`${field} must be a ${rule.type}`);
            }

            if (rule.min !== undefined && value < rule.min) {
                errors.push(`${field} must be at least ${rule.min}`);
            }

            if (rule.max !== undefined && value > rule.max) {
                errors.push(`${field} must be no more than ${rule.max}`);
            }
        }

        if (errors.length > 0) {
            return res.status(400).json({ errors });
        }

        next();
    };
};
