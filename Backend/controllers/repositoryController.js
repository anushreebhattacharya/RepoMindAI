
const Repository = require("../models/Repository");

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


const uploadRepository = async (req, res) => {
    let repository;

    try {
        // 1. Validate upload
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a ZIP file"
            });
        }

        // 2. Extract ZIP
        const entries = extractZip(req.file.buffer);

        // 3. Scan source files
        const scannedFiles = scanFiles(entries);

        if (scannedFiles.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No supported source files found"
            });
        }

        // 4. Create repository
        const repositoryName = req.file.originalname
            .replace(/\.zip$/i, "");

        repository = await Repository.create({
            name: repositoryName,
            owner: req.user._id,
            files: scannedFiles.map(file => file.filePath),
            totalFiles: scannedFiles.length,
            totalChunks: 0,
            ingestionStatus: "processing"
        });

        // 5. Parse and chunk files
        const ingestionResult = ingestRepository(
            repository._id,
            scannedFiles
        );

        // 6. Generate embeddings
        const embeddedChunks = await generateChunkEmbeddings(
            ingestionResult.chunks
        );

        // 7. Store vectors in ChromaDB
        const storedCount = await storeChunks(
            repository._id,
            embeddedChunks
        );

        // 8. Update repository status
        repository.totalFiles = ingestionResult.totalFiles;
        repository.totalChunks = storedCount;
        repository.ingestionStatus = "completed";
        repository.errorMessage = "";

        await repository.save();

        return res.status(201).json({
            success: true,
            message: "Repository uploaded and indexed successfully",

            repository: {
                id: repository._id,
                name: repository.name,
                totalFiles: repository.totalFiles,
                totalChunks: repository.totalChunks,
                ingestionStatus: repository.ingestionStatus
            }
        });

    } catch (error) {
        console.error("Repository ingestion error:", error);

        if (repository) {
            repository.ingestionStatus = "failed";
            repository.errorMessage = error.message;

            await repository.save();
        }

        return res.status(500).json({
            success: false,
            message: error.message || "Repository ingestion failed"
        });
    }
};


module.exports = {
    uploadRepository
};
