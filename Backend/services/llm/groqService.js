
const groq = require("../../config/groq");

const generateAnswer = async (prompt) => {
    try {
        const completion = await groq.chat.completions.create({
            model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",

            messages: [
                {
                    role: "system",
                    content: "You are RepoMind AI, an expert codebase analysis assistant. Answer questions using only the provided repository context. Do not invent functions, files, or implementation details. If the context is insufficient, clearly say so. Cite relevant source file paths and line numbers."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],

            temperature: 0.2,
            max_tokens: 1500
        });

        return completion.choices[0].message.content;

    } catch (error) {
        console.error("Groq API error:", error.message);
        throw error;
    }
};

module.exports = {
    generateAnswer
};
