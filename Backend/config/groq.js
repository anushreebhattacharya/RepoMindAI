const Groq = require("groq-sdk");

const apiKey = process.env.GROQ_API_KEY?.trim();

if (!apiKey) {
    throw new Error("GROQ_API_KEY is missing");
}

const groq = new Groq({
    apiKey: apiKey
});

module.exports = groq;