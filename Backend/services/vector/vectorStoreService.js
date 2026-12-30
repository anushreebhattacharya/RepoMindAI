
const {
    getRepositoryCollection
} = require("./collectionService");

const storeChunks = async (repositoryId, chunks) => {
    try {
        if (!chunks.length) {
            return 0;
        }

        const collection = await getRepositoryCollection(repositoryId);

        const batchSize = 100;

        for (let i = 0; i < chunks.length; i += batchSize) {
            const batch = chunks.slice(i, i + batchSize);

            const ids = batch.map((chunk) => {
                return `${repositoryId}_${chunk.metadata.filePath}_${chunk.metadata.chunkIndex}`;
            });

            const documents = batch.map(chunk => chunk.content);

            const embeddings = batch.map(chunk => chunk.embedding);

            const metadatas = batch.map(chunk => ({
                ...chunk.metadata,
                repositoryId: repositoryId.toString()
            }));

            await collection.upsert({
                ids,
                documents,
                embeddings,
                metadatas
            });
        }

        return chunks.length;

    } catch (error) {
        console.error("Vector storage error:", error.message);
        throw error;
    }
};

module.exports = {
    storeChunks
};
