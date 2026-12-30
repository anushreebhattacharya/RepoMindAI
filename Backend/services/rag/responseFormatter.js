const formatSources = (chunks = []) => {
    return chunks.map((chunk) => ({
        filePath: chunk.metadata?.filePath || "",
        chunkId: chunk.id || "",
        startLine: chunk.metadata?.startLine,
        endLine: chunk.metadata?.endLine,
        content: chunk.content || ""
    }));
};

const formatResponse = (answer, chunks = []) => {
    return {
        answer,
        sources: formatSources(chunks)
    };
};

module.exports = {
    formatSources,
    formatResponse
};