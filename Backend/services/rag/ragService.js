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

const {
    formatResponse
} = require("./responseFormatter");

const {
    TOP_K
} = require("../../utils/constants");


const askRepository = async (repositoryId, question) => {

    const questionEmbedding = await generateEmbedding(
        question
    );

    const retrievedChunks = await retrieveChunks(
        repositoryId,
        questionEmbedding,
        TOP_K
    );

    if (!retrievedChunks.length) {

        return {
            answer: "I could not find relevant code to answer your question.",
            sources: []
        };
    }

    const context = buildContext(retrievedChunks);

    const prompt = buildPrompt(question, context);

    const answer = await generateAnswer(prompt);

    return formatResponse(
        answer,
        retrievedChunks
    );
};

module.exports = {
    askRepository
};