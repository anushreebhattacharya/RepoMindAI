const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
    try {
        let token;

        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer ")
        ) {
            token = req.headers.authorization.split(" ")[1];
        }

        if (!token) {
            res.status(401);
            throw new Error("Not authorized, no token provided");
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        )
        
        const user = await User.findById(decoded.id)
            .select("-password");

        if (!user) {
            res.status(401);
            throw new Error("User no longer exists");
        }

        req.user = user;

        next();

    } catch (error) {
        if (error.name === "JsonWebTokenError" ||
            error.name === "TokenExpiredError") {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token"
            });
        }

        next(error);
    }
};

module.exports = { protect };