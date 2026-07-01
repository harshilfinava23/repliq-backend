const jwt = require("jsonwebtoken");
const Business = require("../models/Business");

const protect = async (req, res, next) => {
    try {
        let token;

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not authorized. No token provided.",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.business = await Business.findById(decoded.id).select("-password");

        if (!req.business) {
            return res.status(401).json({
                success: false,
                message: "Business not found.",
            });
        }

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token.",
        });
    }
};

module.exports = { protect };