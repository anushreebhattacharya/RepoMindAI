const { chroma } = require("../../config/chroma");

const getCollectionName = (repositoryId) => {
    return `repo_${repositoryId.toString()}`;
};

const getRepositoryCollection = async (repositoryId) => {

    return chroma.getOrCreateCollection({
        name: getCollectionName(repositoryId),
        embeddingFunction: null,
        configuration: {
            hnsw: {
                space: "cosine"
            }
        }
    });
};

const deleteRepositoryCollection = async (repositoryId) => {

    try {
        await chroma.deleteCollection({
            name: getCollectionName(repositoryId)
        });

    } catch (error) {

        if (error.name !== "ChromaNotFoundError") {
            throw error;
        }
    }
};

module.exports = {
    client: chroma,
    getCollectionName,
    getRepositoryCollection,
    deleteRepositoryCollection
};