const {
    CHUNK_SIZE,
    CHUNK_OVERLAP
} = require("../../utils/constants");

const chunkCode = (
    content,
    chunkSize = CHUNK_SIZE,
    overlap = CHUNK_OVERLAP
) => {

    if (
        !Number.isInteger(chunkSize) ||
        !Number.isInteger(overlap) ||
        chunkSize <= 0 ||
        overlap < 0 ||
        overlap >= chunkSize
    ) {
        throw new Error("Invalid chunk configuration");
    }

    const lines = content.split(/\r?\n/);
    const chunks = [];

    let start = 0;
    let chunkIndex = 0;

    while (start < lines.length) {

        const end = Math.min(
            start + chunkSize,
            lines.length
        );

        const chunkContent = lines
            .slice(start, end)
            .join("\n");

        if (chunkContent.trim()) {

            chunks.push({
                chunkIndex: chunkIndex++,
                content: chunkContent,
                startLine: start + 1,
                endLine: end
            });
        }

        if (end === lines.length) {
            break;
        }

        start = end - overlap;
    }

    return chunks;
};

module.exports = { chunkCode };