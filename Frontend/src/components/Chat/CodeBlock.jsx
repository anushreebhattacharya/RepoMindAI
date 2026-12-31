import { useState } from "react";
import formatCode from "../../utils/formatCode";

export default function CodeBlock({
    code = "",
    language = ""
}) {
    const [copied, setCopied] = useState(false);

    const copyCode = async () => {
        try {
            await navigator.clipboard.writeText(code);

            setCopied(true);

            setTimeout(() => setCopied(false), 2000);
        } catch {
            alert("Unable to copy code");
        }
    };

    return (
        <div className="rounded-lg bg-slate-900 text-white p-3">
            <div className="flex justify-between text-sm mb-3">
                <span>{language || "Code"}</span>

                <button onClick={copyCode}>
                    {copied ? "Copied!" : "Copy"}
                </button>
            </div>

            <pre className="overflow-auto">
                <code>{formatCode(code)}</code>
            </pre>
        </div>
    );
}