const express = require("express");

const {
    createChat,
    sendMessage,
    getChat
} = require("../controllers/chatController");

const {
    getChatHistory,
    deleteChat
} = require("../controllers/historyController");

const {
    protect
} = require("../middleware/authMiddleware");

const {
    chatLimiter
} = require("../middleware/rateLimitMiddleware");

const router = express.Router();

router.use(protect);

router.get("/", getChatHistory);

router.post("/", createChat);

router.post(
    "/:chatId/messages",
    chatLimiter,
    sendMessage
);

router.get("/:chatId", getChat);

router.delete("/:chatId", deleteChat);

module.exports = router;