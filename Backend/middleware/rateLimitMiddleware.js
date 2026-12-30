const rateLimit = require("express-rate-limit");

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    message: {
        success: false,
        message: "Too many requests. Try again later."
    }
});

const chatLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 20,
    message: {
        success: false,
        message: "Too many chat requests. Try again later."
    }
});

module.exports = {
    authLimiter,
    chatLimiter
};