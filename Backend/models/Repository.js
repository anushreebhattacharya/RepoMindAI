const mongoose = require("mongoose");

const repositorySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        files: {
            type: [String],
            default: []
        },

        ingestionStatus: {
            type: String,
            enum: [
                "pending",
                "processing",
                "completed",
                "failed"
            ],
            default: "pending"
        },

        totalFiles: {
            type: Number,
            default: 0
        },

        totalChunks: {
            type: Number,
            default: 0
        },

        errorMessage: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

repositorySchema.index({ owner: 1, createdAt: -1 });

module.exports = mongoose.model(
    "Repository",
    repositorySchema
);