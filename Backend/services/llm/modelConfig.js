const modelConfig = {
    model:
        process.env.GROQ_MODEL ||
        "llama-3.3-70b-versatile",

    temperature: 0.2,

    max_tokens: 1500
};

module.exports = modelConfig;