import { useState } from "react";
import { Copy, Check, Code2 } from "lucide-react";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

export default function CodeBlock({
    code = "",
    language = ""
}) {
    const [copied, setCopied] = useState(false);
    const [copyError, setCopyError] = useState(false);

    const copyCode = async () => {
        try {
            await navigator.clipboard.writeText(code);

            setCopied(true);
            setCopyError(false);

            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopyError(true);
        }
    };

    return (
        <div className="my-4 rounded-xl
            overflow-hidden border border-white/10
            bg-[#0B1120] min-w-0"
        >
            <div className="flex items-center justify-between
                gap-3 px-4 py-3 bg-[#111827]
                border-b border-white/10"
            >
                <div className="flex items-center gap-2
                    text-xs font-medium text-slate-400"
                >
                    <Code2 size={16} className="text-indigo-400" />

                    <span>{language || "Plain text"}</span>
                </div>

                <button
                    type="button"
                    onClick={copyCode}
                    className="flex items-center gap-1.5
                    text-xs text-slate-400 hover:text-white
                    hover:bg-white/5 rounded-md px-2 py-1
                    transition-colors"
                >
                    {copied ? (
                        <Check
                            size={15}
                            className="text-emerald-400"
                        />
                    ) : (
                        <Copy size={14} />
                    )}

                    {copied
                        ? "Copied!"
                        : copyError
                            ? "Retry copy"
                            : "Copy code"}
                </button>
            </div>

            <div className="overflow-x-auto text-[13px]">
                <SyntaxHighlighter
                    language={language || "text"}
                    style={vscDarkPlus}
                    showLineNumbers={Boolean(language)}
                    wrapLongLines={false}
                    className="!m-0 !rounded-none !bg-[#0B1120] !p-4 !text-[13px]"
                >
                    {code}
                </SyntaxHighlighter>
            </div>
        </div>
    );
}