const createCodeAssistantPrompt = (question, context) => {
    return `
Analyze the following repository context.

<repository_context>
${context}
</repository_context>

<user_question>
${question}
</user_question>

Provide:
- A direct answer
- Relevant implementation details
- File paths and line numbers
- Code examples when useful
- Limitations of the available context
`;
};

module.exports = {
    createCodeAssistantPrompt
};