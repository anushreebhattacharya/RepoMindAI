
const path = require("path");

const getLanguage = (filePath) => {
    const extension = path.extname(filePath).toLowerCase();

    const languageMap = {
        ".js": "javascript",
        ".jsx": "javascript",
        ".ts": "typescript",
        ".tsx": "typescript",
        ".py": "python",
        ".java": "java",
        ".cpp": "cpp",
        ".c": "c",
        ".h": "c",
        ".json": "json",
        ".html": "html",
        ".css": "css",
        ".md": "markdown",
        ".sql": "sql",
        ".yml": "yaml",
        ".yaml": "yaml",
        ".xml": "xml",
        ".go": "go",
        ".rs": "rust",
        ".php": "php",
        ".sh": "shell"
    };

    return languageMap[extension] || "unknown";
};

const extractMetadata = (chunk, filePath, repositoryId) => {
    return {
        repositoryId: repositoryId.toString(),
        filePath: filePath,
        language: getLanguage(filePath),
        chunkIndex: chunk.chunkIndex,
        startLine: chunk.startLine,
        endLine: chunk.endLine
    };
};

module.exports = { extractMetadata, getLanguage };
