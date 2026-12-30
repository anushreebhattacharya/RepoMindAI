const groq = require("../../config/groq");
const modelConfig = require("./modelConfig");

const {
    CODE_ASSISTANT_SYSTEM_PROMPT
} = require("../../prompts/systemPrompts");

const generateAnswer = async (prompt) => {

    const completion = await groq.chat.completions.create({

        ...modelConfig,

        messages: [
            {
                role: "system",
                content: CODE_ASSISTANT_SYSTEM_PROMPT
            },
            {
                role: "user",
                content: prompt
            }
        ]
    });

    const answer = completion.choices[0]?.message?.content;

    if (!answer?.trim()) {
        throw new Error("LLM returned an empty response");
    }

    return answer;
};

module.exports = {
    generateAnswer
};