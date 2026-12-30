
const { parseFiles } = require("./fileParser");
const { chunkCode } = require("./codeChunker");
const { extractMetadata } = require("./metaDataExtractor");

const ingestRepository = (repositoryId, files) => {
    try {
        const parsedFiles = parseFiles(files);

        const allChunks = [];

        for (const file of parsedFiles) {
            const chunks = chunkCode(file.content);

            for (const chunk of chunks) {
                const metadata = extractMetadata(
                    chunk,
                    file.filePath,
                    repositoryId
                );

                allChunks.push({
                    content: chunk.content,
                    metadata: metadata
                });
            }
        }

        return {
            totalFiles: parsedFiles.length,
            totalChunks: allChunks.length,
            chunks: allChunks
        };

    } catch (error) {
        throw new Error(`Repository ingestion failed: ${error.message}`);
    }
};

module.exports = { ingestRepository };
