const Chat = require("../models/Chat");
const Message = require("../models/Message");
const Repository = require("../models/Repository");

const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

const {
    objectIdSchema,
    createChatSchema,
    sendMessageSchema
} = require("../validators/chatValidator");

const {
    askRepository
} = require("../services/rag/ragService");


// Create a new chat
const createChat = asyncHandler(async (req, res) => {

    const validation = createChatSchema.safeParse(req.body);

    if (!validation.success) {
        throw new ApiError(400, "Valid repository ID is required");
    }

    const { repositoryId } = validation.data;

    const repository = await Repository.findOne({
        _id: repositoryId,
        owner: req.user._id,
        ingestionStatus: "completed"
    });

    if (!repository) {
        throw new ApiError(404, "Indexed repository not found");
    }

    const chat = await Chat.create({
        title: "New Chat",
        repository: repository._id,
        user: req.user._id
    });

    return res.status(201).json({
        success: true,
        message: "Chat created successfully",
        chat
    });
});


// Send message and generate AI response
const sendMessage = asyncHandler(async (req, res) => {

    const validation = sendMessageSchema.safeParse(req.body);

    if (!validation.success) {
        throw new ApiError(400, "Enter a valid question");
    }

    if (!objectIdSchema.safeParse(req.params.chatId).success) {
        throw new ApiError(400, "Invalid chat ID");
    }

    const { question } = validation.data;

    const chat = await Chat.findOne({
        _id: req.params.chatId,
        user: req.user._id
    });

    if (!chat) {
        throw new ApiError(404, "Chat not found");
    }

    const repository = await Repository.findOne({
        _id: chat.repository,
        owner: req.user._id,
        ingestionStatus: "completed"
    });

    if (!repository) {
        throw new ApiError(404, "Indexed repository not found");
    }

    const result = await askRepository(
        repository._id,
        question
    );

    const userMessage = await Message.create({
        chat: chat._id,
        role: "user",
        content: question
    });

    const assistantMessage = await Message.create({
        chat: chat._id,
        role: "assistant",
        content: result.answer,
        sources: result.sources || []
    });

    if (chat.title === "New Chat") {
        chat.title = question.substring(0, 60);
    }

    chat.updatedAt = new Date();

    await chat.save();

    return res.status(200).json({
        success: true,
        message: "Response generated successfully",
        answer: result.answer,
        sources: result.sources || [],
        chatId: chat._id,
        userMessage,
        assistantMessage
    });
});


// Get a specific chat and its messages
const getChat = asyncHandler(async (req, res) => {

    if (!objectIdSchema.safeParse(req.params.chatId).success) {
        throw new ApiError(400, "Invalid chat ID");
    }

    const chat = await Chat.findOne({
        _id: req.params.chatId,
        user: req.user._id
    }).populate("repository", "name");

    if (!chat) {
        throw new ApiError(404, "Chat not found");
    }

    const messages = await Message.find({
        chat: chat._id
    }).sort({ createdAt: 1, _id: 1 });

    return res.status(200).json({
        success: true,
        chat: {
            ...chat.toObject(),
            messages
        }
    });
});

module.exports = {
    createChat,
    sendMessage,
    getChat
};