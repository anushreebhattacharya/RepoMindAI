const Repository = require("../models/Repository");
const Chat = require("../models/Chat");
const Message = require("../models/Message");

const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

const {
    objectIdSchema
} = require("../validators/chatValidator");

const {
    validateRepositoryUpload
} = require("../validators/repositoryValidator");

const {
    extractZip
} = require("../services/repository/zipService");

const {
    scanFiles
} = require("../services/repository/fileScanner");

const {
    ingestRepository
} = require("../services/ingestion/ingestionService");

const {
    generateChunkEmbeddings
} = require("../services/embeddings/embeddingService");

const {
    storeChunks
} = require("../services/vector/vectorStoreService");

const {
    deleteRepositoryCollection
} = require("../services/vector/collectionService");


// Upload and index repository
const uploadRepository = asyncHandler(async (req, res) => {

    let repository;

    try {

        validateRepositoryUpload(req.file);

        const entries = extractZip(req.file.buffer);

        const scannedFiles = scanFiles(entries);

        if (!scannedFiles.length) {
            throw new ApiError(
                400,
                "No supported source files found"
            );
        }

        repository = await Repository.create({

            name: req.file.originalname.replace(/\.zip$/i, ""),

            owner: req.user._id,

            files: scannedFiles.map(file => file.filePath),

            totalFiles: scannedFiles.length,

            ingestionStatus: "processing"
        });

        const ingestionResult = ingestRepository(
            repository._id,
            scannedFiles
        );

        const embeddedChunks = await generateChunkEmbeddings(
            ingestionResult.chunks
        );

        const storedCount = await storeChunks(
            repository._id,
            embeddedChunks
        );

        repository.totalFiles = ingestionResult.totalFiles;
        repository.totalChunks = storedCount;
        repository.ingestionStatus = "completed";
        repository.errorMessage = "";

        await repository.save();

        return res.status(201).json({
            success: true,
            message: "Repository uploaded and indexed successfully",
            repository
        });

    } catch (error) {

        if (repository) {

            repository.ingestionStatus = "failed";
            repository.errorMessage = "Repository ingestion failed";

            await repository.save();

            try {
                await deleteRepositoryCollection(repository._id);
            } catch (cleanupError) {
                console.error(cleanupError);
            }
        }

        throw error;
    }
});


// Get all repositories
const getUserRepositories = asyncHandler(async (req, res) => {

    const repositories = await Repository.find({
        owner: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
        success: true,
        totalRepositories: repositories.length,
        repositories
    });
});


// Get repository details
const getRepositoryById = asyncHandler(async (req, res) => {

    if (!objectIdSchema.safeParse(req.params.id).success) {
        throw new ApiError(400, "Invalid repository ID");
    }

    const repository = await Repository.findOne({
        _id: req.params.id,
        owner: req.user._id
    });

    if (!repository) {
        throw new ApiError(404, "Repository not found");
    }

    return res.status(200).json({
        success: true,
        repository
    });
});


// Delete repository
const deleteRepository = asyncHandler(async (req, res) => {

    if (!objectIdSchema.safeParse(req.params.id).success) {
        throw new ApiError(400, "Invalid repository ID");
    }

    const repository = await Repository.findOne({
        _id: req.params.id,
        owner: req.user._id
    });

    if (!repository) {
        throw new ApiError(404, "Repository not found");
    }

    if (repository.ingestionStatus === "processing") {
        throw new ApiError(409, "Repository is being indexed");
    }

    await deleteRepositoryCollection(repository._id);

    const chats = await Chat.find({
        repository: repository._id,
        user: req.user._id
    }).select("_id");

    const chatIds = chats.map(chat => chat._id);

    await Message.deleteMany({
        chat: { $in: chatIds }
    });

    await Chat.deleteMany({
        _id: { $in: chatIds }
    });

    await repository.deleteOne();

    return res.status(200).json({
        success: true,
        message: "Repository deleted successfully"
    });
});

module.exports = {
    uploadRepository,
    getUserRepositories,
    getRepositoryById,
    deleteRepository
};