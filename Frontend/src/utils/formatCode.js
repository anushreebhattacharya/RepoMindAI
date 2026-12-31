export default function formatCode(code = "") {
    return String(code).replace(/\r\n/g, "\n");
}