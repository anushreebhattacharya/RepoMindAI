
const Chat = require("../models/Chat");
const Repository = require("../models/Repository");

const {
    askRepository
} = require("../services/rag/ragService");


// 1. Create a new chat
const createChat = async (req, res) => {
    try {
        const { repositoryId } = req.body;

        if (!repositoryId) {
            return res.status(400).json({
                success: false,
                message: "Repository ID is required"
            });
        }

        // Verify repository belongs to logged-in user
        const repository = await Repository.findOne({
            _id: repositoryId,
            owner: req.user._id,
            ingestionStatus: "completed"
        });

        if (!repository) {
            return res.status(404).json({
                success: false,
                message: "Indexed repository not found"
            });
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

    } catch (error) {
        console.error("Create Chat Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 2. Send message and generate AI response
const sendMessage = async (req, res) => {
    try {
        const { question } = req.body;

        if (!question || !question.trim()) {
            return res.status(400).json({
                success: false,
                message: "Question is required"
            });
        }

        // Find chat belonging to logged-in user
        const chat = await Chat.findOne({
            _id: req.params.chatId,
            user: req.user._id
        });

        if (!chat) {
            return res.status(404).json({
                success: false,
                message: "Chat not found"
            });
        }

        // Verify repository ownership and indexing status
        const repository = await Repository.findOne({
            _id: chat.repository,
            owner: req.user._id,
            ingestionStatus: "completed"
        });

        if (!repository) {
            return res.status(404).json({
                success: false,
                message: "Indexed repository not found"
            });
        }

        // Save user question
        chat.messages.push({
            role: "user",
            content: question.trim()
        });

        // Run RAG pipeline
        const result = await askRepository(
            repository._id,
            question.trim()
        );

        // Save assistant response
        chat.messages.push({
            role: "assistant",
            content: result.answer,
            sources: result.sources
        });

        // Generate title from first question
        if (chat.messages.length === 2) {
            chat.title = question.trim().substring(0, 60);
        }

        await chat.save();

        return res.status(200).json({
            success: true,
            message: "Response generated successfully",
            answer: result.answer,
            sources: result.sources,
            chatId: chat._id
        });

    } catch (error) {
        console.error("Send Message Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 3. Get a specific chat with messages
const getChat = async (req, res) => {
    try {
        const chat = await Chat.findOne({
            _id: req.params.chatId,
            user: req.user._id
        }).populate("repository", "name");

        if (!chat) {
            return res.status(404).json({
                success: false,
                message: "Chat not found"
            });
        }

        return res.status(200).json({
            success: true,
            chat
        });

    } catch (error) {
        console.error("Get Chat Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createChat,
    sendMessage,
    getChat
};
