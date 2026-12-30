
const Chat = require("../models/Chat");


// Get all chats of logged-in user
const getChatHistory = async (req, res) => {
    try {
        const chats = await Chat.find({
            owner: req.user._id
        })
        .populate("repository", "name")
        .select("title repository createdAt updatedAt")
        .sort({ updatedAt: -1 });

        return res.status(200).json({
            success: true,
            totalChats: chats.length,
            chats
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Delete a chat
const deleteChat = async (req, res) => {
    try {
        const chat = await Chat.findOneAndDelete({
            _id: req.params.chatId,
            owner: req.user._id
        });

        if (!chat) {
            return res.status(404).json({
                success: false,
                message: "Chat not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Chat deleted successfully"
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    getChatHistory,
    deleteChat
};
