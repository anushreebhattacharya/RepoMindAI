
const chunkCode = (content, chunkSize = 80, overlap = 10) => {
    const lines = content.split("\n");
    const chunks = [];

    if (overlap >= chunkSize) {
        throw new Error("Overlap must be smaller than chunk size");
    }

    let start = 0;
    let chunkIndex = 0;

    while (start < lines.length) {
        const end = Math.min(start + chunkSize, lines.length);

        const chunkContent = lines
            .slice(start, end)
            .join("\n");

        if (chunkContent.trim()) {
            chunks.push({
                chunkIndex: chunkIndex,
                content: chunkContent,
                startLine: start + 1,
                endLine: end
            });

            chunkIndex++;
        }

        if (end === lines.length) {
            break;
        }

        start = end - overlap;
    }

    return chunks;
};

module.exports = { chunkCode };
