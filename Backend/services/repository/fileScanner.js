
const path = require("path");

const allowedExtensions = [
    ".js",
    ".jsx",
    ".ts",
    ".tsx",
    ".json",
    ".py",
    ".java",
    ".cpp",
    ".c",
    ".h",
    ".html",
    ".css",
    ".md",
    ".sql",
    ".yml",
    ".yaml",
    ".xml",
    ".go",
    ".rs",
    ".php",
    ".sh"
];

const ignoredFolders = [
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
];

const shouldIgnore = (filePath) => {

    const parts = filePath.split("/");

    
    if (parts.some(part => ignoredFolders.includes(part))) {
        return true;
    }

   
    if (parts.some(part => part.startsWith("."))) {
        return true;
    }

    if (parts.some(part => /^\.env/i.test(part))) {
        return true;
    }

    return false;
};

const scanFiles = (entries) => {

    const scannedFiles = [];

    for (const file of entries) {

        const filePath = file.filePath;

        if (shouldIgnore(filePath)) {
            continue;
        }

        const extension = path.extname(filePath).toLowerCase();

        if (!allowedExtensions.includes(extension)) {
            continue;
        }

        const contentBuffer = file.entry.getData();

      
        if (contentBuffer.includes(0)) {
            continue;
        }

        const content = contentBuffer.toString("utf8");

        if (!content.trim()) {
            continue;
        }

        scannedFiles.push({
            filePath,
            content
        });
    }

    return scannedFiles;
};

module.exports = { scanFiles };
