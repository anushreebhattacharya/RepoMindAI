const path = require("path");

const ALLOWED_EXTENSIONS = new Set([
    ".js", ".jsx", ".ts", ".tsx",
    ".json", ".py", ".java",
    ".cpp", ".c", ".h",
    ".html", ".css", ".md",
    ".sql", ".yml", ".yaml",
    ".xml", ".go", ".rs",
    ".php", ".sh"
]);

const IGNORED_FOLDERS = new Set([
    "node_modules",
    ".git",
    "dist",
    "build",
    "coverage",
    ".next",
    ".venv",
    "venv",
    "__pycache__",
    "vendor"
]);

const shouldIgnore = (filePath) => {
    const parts = filePath
        .replace(/\\/g, "/")
        .split("/");

    return parts.some(
        part =>
            IGNORED_FOLDERS.has(part.toLowerCase()) ||
            part.startsWith(".")
    );
};

const isSupportedFile = (filePath) => {
    return (
        !shouldIgnore(filePath) &&
        ALLOWED_EXTENSIONS.has(
            path.extname(filePath).toLowerCase()
        )
    );
};

module.exports = {
    shouldIgnore,
    isSupportedFile,
    ALLOWED_EXTENSIONS,
    IGNORED_FOLDERS
};