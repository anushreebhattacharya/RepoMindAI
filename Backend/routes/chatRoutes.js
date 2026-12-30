
const express = require("express");

const router = express.Router();

const {
    createChat,
    sendMessage,
    getChat
} = require("../controllers/chatController");

const {
    deleteChat
} = require("../controllers/historyController");

const {
    protect
} = require("../middleware/authMiddleware");

router.post("/", protect, createChat);

router.post("/:chatId/messages", protect, sendMessage);

router.get("/:chatId", protect, getChat);

router.delete("/:chatId", protect, deleteChat);

module.exports = router;
