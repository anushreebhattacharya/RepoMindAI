
const AdmZip = require("adm-zip");

const extractZip = (zipBuffer) => {

    if (
        !zipBuffer ||
        zipBuffer.length < 4 ||
        zipBuffer[0] !== 0x50 ||
        zipBuffer[1] !== 0x4B
    ) {
        throw new Error("Invalid ZIP file");
    }

    const zip = new AdmZip(zipBuffer);

    const entries = zip.getEntries();

    if (entries.length > 5000) {
        throw new Error("Too many files in ZIP");
    }

    let totalSize = 0;

    const files = [];

    for (const entry of entries) {

        if (entry.isDirectory) continue;

        const filePath = entry.entryName.replace(/\\/g, "/");

        const parts = filePath.split("/");

        
        if (
            filePath.startsWith("/") ||
            /^[a-zA-Z]:/.test(filePath) ||
            parts.includes("..") ||
            parts.includes(".") ||
            filePath.includes("\0")
        ) {
            throw new Error("Unsafe file path detected");
        }

        const size = entry.header.size;

        totalSize += size;

       
        if (totalSize > 50 * 1024 * 1024) {
            throw new Error("ZIP contents exceed 50 MB");
        }

       
        if (size > 5 * 1024 * 1024) {
            throw new Error("Individual file exceeds 5 MB");
        }

        files.push({
            filePath,
            entry
        });
    }

    return files;
};

module.exports = { extractZip };
