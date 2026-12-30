const express = require("express");

const {
    registerUser,
    loginUser,
    getUserProfile,
    updateUserProfile
} = require("../controllers/userController");

const {
    protect
} = require("../middleware/authMiddleware");

const {
    authLimiter
} = require("../middleware/rateLimitMiddleware");

const router = express.Router();

router.post("/register", authLimiter, registerUser);

router.post("/login", authLimiter, loginUser);

router.get("/profile", protect, getUserProfile);

router.put("/profile", protect, updateUserProfile);

module.exports = router;