
const {
    generateEmbedding
} = require("../embeddings/huggingFaceService");

const generateChunkEmbeddings = async (chunks, batchSize = 8) => {
    const embeddedChunks = [];

    for (let i = 0; i < chunks.length; i += batchSize) {
        const batch = chunks.slice(i, i + batchSize);

        const batchResults = await Promise.all(
            batch.map(async (chunk) => {
                const embedding = await generateEmbedding(chunk.content);

                return {
                    ...chunk,
                    embedding
                };
            })
        );

        embeddedChunks.push(...batchResults);

        console.log(
            `Embedded ${embeddedChunks.length}/${chunks.length} chunks`
        );
    }

    return embeddedChunks;
};

module.exports = {
    generateChunkEmbeddings
};
