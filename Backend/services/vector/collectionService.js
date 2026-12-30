
const { ChromaClient } = require("chromadb");

const client = new ChromaClient({
    path: process.env.CHROMA_URL || "http://localhost:8000"
});

const getCollectionName = (repositoryId) => {
    return `repo_${repositoryId.toString()}`;
};

const getRepositoryCollection = async (repositoryId) => {
    const collectionName = getCollectionName(repositoryId);

    const collection = await client.getOrCreateCollection({
        name: collectionName,
        metadata: {
            "hnsw:space": "cosine"
        }
    });

    return collection;
};

const deleteRepositoryCollection = async (repositoryId) => {
    const collectionName = getCollectionName(repositoryId);

    try {
        await client.deleteCollection({
            name: collectionName
        });
    } catch (error) {
        console.log("Collection deletion:", error.message);
    }
};

module.exports = {
    client,
    getCollectionName,
    getRepositoryCollection,
    deleteRepositoryCollection
};
