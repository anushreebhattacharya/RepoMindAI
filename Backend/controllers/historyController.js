const Chat = require("../models/Chat");
const Message = require("../models/Message");

const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

const {
    objectIdSchema
} = require("../validators/chatValidator");


const getChatHistory = asyncHandler(async (req, res) => {

    const chats = await Chat.find({
        user: req.user._id
    })
        .populate("repository", "name")
        .select("title repository createdAt updatedAt")
        .sort({ updatedAt: -1 });

    return res.status(200).json({
        success: true,
        totalChats: chats.length,
        chats
    });
});


const deleteChat = asyncHandler(async (req, res) => {

    if (!objectIdSchema.safeParse(req.params.chatId).success) {
        throw new ApiError(400, "Invalid chat ID");
    }

    const chat = await Chat.findOneAndDelete({
        _id: req.params.chatId,
        user: req.user._id
    });

    if (!chat) {
        throw new ApiError(404, "Chat not found");
    }

    await Message.deleteMany({
        chat: chat._id
    });

    return res.status(200).json({
        success: true,
        message: "Chat deleted successfully"
    });
});

module.exports = {
    getChatHistory,
    deleteChat
};