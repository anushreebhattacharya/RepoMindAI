const { parseFiles } = require("./fileParser");
const { chunkCode } = require("./codeChunker");

const {
    extractMetadata
} = require("./metaDataExtractor");

const {
    MAX_CHUNKS
} = require("../../utils/constants");

const ApiError = require("../../utils/ApiError");

const ingestRepository = (repositoryId, files) => {

    const parsedFiles = parseFiles(files);

    const allChunks = [];

    for (const file of parsedFiles) {

        const chunks = chunkCode(file.content);

        for (const chunk of chunks) {

            if (allChunks.length >= MAX_CHUNKS) {
                throw new ApiError(
                    413,
                    "Repository exceeds the 500-chunk limit"
                );
            }

            const metadata = extractMetadata(
                chunk,
                file.filePath,
                repositoryId
            );

            allChunks.push({
                content: chunk.content,
                metadata
            });
        }
    }

    if (!allChunks.length) {
        throw new ApiError(400, "No indexable code found");
    }

    return {
        totalFiles: parsedFiles.length,
        totalChunks: allChunks.length,
        chunks: allChunks
    };
};

module.exports = { ingestRepository };