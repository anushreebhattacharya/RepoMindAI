
const path = require("path");

const supportedExtensions = [
    ".js", ".jsx", ".ts", ".tsx",
    ".py", ".java", ".cpp", ".c", ".h",
    ".json", ".html", ".css", ".md",
    ".sql", ".yml", ".yaml", ".xml",
    ".go", ".rs", ".php", ".sh"
];

const parseFiles = (files) => {
    const parsedFiles = [];

    for (const file of files) {
        const extension = path.extname(file.filePath).toLowerCase();

        if (!supportedExtensions.includes(extension)) {
            continue;
        }

        if (typeof file.content !== "string") {
            continue;
        }

        const content = file.content.replace(/\r\n/g, "\n");

        if (!content.trim()) {
            continue;
        }

        parsedFiles.push({
            filePath: file.filePath,
            content: content
        });
    }

    return parsedFiles;
};

module.exports = { parseFiles };
