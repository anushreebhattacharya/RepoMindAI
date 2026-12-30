const { ChromaClient } = require("chromadb");

const url = new URL(
    process.env.CHROMA_URL || "http://localhost:8000"
);

const chroma = new ChromaClient({
    host: url.hostname,
    port: Number(url.port || (url.protocol === "https:" ? 443 : 80)),
    ssl: url.protocol === "https:"
});

const getCollection = async () => {
    return chroma.getOrCreateCollection({
        name: "codebase_collection",
        embeddingFunction: null
    });
};

module.exports = {
    chroma,
    getCollection
};