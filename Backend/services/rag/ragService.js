
const {
    generateEmbedding
} = require("../embeddings/huggingFaceService");

const {
    retrieveChunks
} = require("../vector/retrievalService");

const {
    buildContext
} = require("./contextBuilder");

const {
    buildPrompt
} = require("./promptBuilder");

const {
    generateAnswer
} = require("../llm/groqService");


const askRepository = async (repositoryId, question) => {
    try {
        // Step 1: Generate question embedding
        const questionEmbedding = await generateEmbedding(question);

        // Step 2: Retrieve relevant code chunks
        const retrievedChunks = await retrieveChunks(
            repositoryId,
            questionEmbedding,
            5
        );

        if (retrievedChunks.length === 0) {
            return {
                answer: "I could not find relevant code in this repository to answer your question.",
                sources: []
            };
        }

        // Step 3: Build context
        const context = buildContext(retrievedChunks);

        // Step 4: Build prompt
        const prompt = buildPrompt(question, context);

        // Step 5: Generate answer
        const answer = await generateAnswer(prompt);

        // Step 6: Prepare source references
        const sources = retrievedChunks.map(chunk => ({
            filePath: chunk.metadata.filePath,
            startLine: chunk.metadata.startLine,
            endLine: chunk.metadata.endLine
        }));

        return {
            answer,
            sources
        };

    } catch (error) {
        console.error("RAG pipeline error:", error.message);
        throw error;
    }
};

module.exports = {
    askRepository
};
