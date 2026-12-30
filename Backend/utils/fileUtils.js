const path = require("path");

const getFileExtension = (filePath) => {
    return path.extname(filePath).toLowerCase();
};

const normalizePath = (filePath) => {
    return filePath.replace(/\\/g, "/");
};

const getFileName = (filePath) => {
    return path.posix.basename(normalizePath(filePath));
};

const isBinaryFile = (buffer) => {
    return buffer.includes(0);
};

const countLines = (content) => {
    return content.split(/\r?\n/).length;
};

module.exports = {
    getFileExtension,
    normalizePath,
    getFileName,
    isBinaryFile,
    countLines
};