let embeddingPipelinePromise = null;

const loadEmbeddingModel = async () => {

    if (!embeddingPipelinePromise) {

        embeddingPipelinePromise = (async () => {

            const { pipeline } = await import(
                "@huggingface/transformers"
            );

            console.log("Loading embedding model...");

            const model = await pipeline(
                "feature-extraction",
                process.env.EMBEDDING_MODEL ||
                    "Xenova/all-MiniLM-L6-v2"
            );

            console.log("Embedding model loaded");

            return model;

        })().catch(error => {

            embeddingPipelinePromise = null;

            throw error;
        });
    }

    return embeddingPipelinePromise;
};

const generateEmbedding = async (text) => {

    if (typeof text !== "string" || !text.trim()) {
        throw new Error("Invalid embedding input");
    }

    const model = await loadEmbeddingModel();

    const output = await model(text, {
        pooling: "mean",
        normalize: true
    });

    const embedding = Array.from(output.data);

    if (embedding.length !== 384) {
        throw new Error("Unexpected embedding dimension");
    }

    return embedding;
};

module.exports = {
    loadEmbeddingModel,
    generateEmbedding
};