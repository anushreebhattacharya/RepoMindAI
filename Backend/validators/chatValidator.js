const { z } = require("zod");

const objectIdSchema = z.string().regex(
    /^[a-fA-F0-9]{24}$/,
    "Invalid MongoDB ID"
);

const createChatSchema = z.object({
    repositoryId: objectIdSchema
});

const sendMessageSchema = z.object({
    question: z.string()
        .trim()
        .min(1, "Question is required")
        .max(4000)
});

module.exports = {
    objectIdSchema,
    createChatSchema,
    sendMessageSchema
};