
const buildContext = (chunks, maxCharacters = 18000) => {
    let context = "";

    for (const chunk of chunks) {
        const metadata = chunk.metadata || {};

        const source = `
File: ${metadata.filePath}
Language: ${metadata.language}
Lines: ${metadata.startLine}-${metadata.endLine}

Code:
${chunk.content}

--------------------------------
`;

        if (context.length + source.length > maxCharacters) {
            break;
        }

        context += source;
    }

    return context;
};

module.exports = {
    buildContext
};
