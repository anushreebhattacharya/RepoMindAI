const {
    createCodeAssistantPrompt
} = require("../../prompts/codeAssistantPrompt");

const {
    MAX_CONTEXT_CHARACTERS
} = require("../../utils/constants");

const buildPrompt = (question, context) => {

    return createCodeAssistantPrompt(
        question,
        context.slice(0, MAX_CONTEXT_CHARACTERS)
    );
};

module.exports = { buildPrompt };