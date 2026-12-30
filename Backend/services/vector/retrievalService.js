
const {
    getRepositoryCollection
} = require("./collectionService");

const retrieveChunks = async (
    repositoryId,
    queryEmbedding,
    numberOfResults = 5
) => {
    try {
        const collection = await getRepositoryCollection(repositoryId);

        const results = await collection.query({
            queryEmbeddings: [queryEmbedding],
            nResults: numberOfResults,
            where: {
                repositoryId: repositoryId.toString()
            },
            include: [
                "documents",
                "metadatas",
                "distances"
            ]
        });

        const retrievedChunks = [];

        const documents = results.documents?.[0] || [];
        const metadatas = results.metadatas?.[0] || [];
        const distances = results.distances?.[0] || [];
        const ids = results.ids?.[0] || [];

        for (let i = 0; i < documents.length; i++) {
            retrievedChunks.push({
                id: ids[i],
                content: documents[i],
                metadata: metadatas[i],
                distance: distances[i]
            });
        }

        return retrievedChunks;

    } catch (error) {
        console.error("Retrieval error:", error.message);
        throw error;
    }
};

module.exports = {
    retrieveChunks
};
