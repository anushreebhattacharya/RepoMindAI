
const { pipeline } = require("@huggingface/transformers");

let embeddingPipeline = null;

const loadEmbeddingModel = async () => {
    if (!embeddingPipeline) {
        console.log("Loading Hugging Face embedding model...");

        embeddingPipeline = await pipeline(
            "feature-extraction",
            process.env.EMBEDDING_MODEL || "Xenova/all-MiniLM-L6-v2"
        );

        console.log("Embedding model loaded successfully");
    }

    return embeddingPipeline;
};

const generateEmbedding = async (text) => {
    try {
        const model = await loadEmbeddingModel();

        const output = await model(text, {
            pooling: "mean",
            normalize: true
        });

        return Array.from(output.data);

    } catch (error) {
        console.error("Embedding generation error:", error.message);
        throw error;
    }
};

module.exports = {
    loadEmbeddingModel,
    generateEmbedding
};
