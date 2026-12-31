import {
    FileCode2,
    ChevronDown,
    Hash
} from "lucide-react";

import CodeBlock from "./CodeBlock";

const languageMap = {
    js: "javascript",
    jsx: "jsx",
    ts: "typescript",
    tsx: "tsx",
    py: "python",
    java: "java",
    cpp: "cpp",
    c: "c",
    h: "c",
    html: "html",
    css: "css",
    json: "json",
    md: "markdown",
    sql: "sql",
    yaml: "yaml",
    yml: "yaml",
    sh: "bash",
    xml: "xml"
};

export default function SourceReference({ source }) {
    const filePath = source.filePath || "Unknown file";

    const fileName = filePath.split(/[\\/]/).pop();

    const extension = fileName
        .split(".")
        .pop()
        .toLowerCase();

    const language = languageMap[extension] || "";

    return (
        <details
            className="group rounded-xl border border-white/10
            bg-[#0B1120]/70 overflow-hidden
            hover:border-indigo-500/30 transition-colors"
        >
            <summary
                className="flex items-center gap-3 p-3
                cursor-pointer list-none
                [&::-webkit-details-marker]:hidden"
            >
                <div className="w-9 h-9 rounded-lg
                    bg-cyan-500/10 text-cyan-400
                    flex items-center justify-center shrink-0"
                >
                    <FileCode2 size={18} />
                </div>

                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium
                        text-slate-200 truncate"
                    >
                        {fileName}
                    </p>

                    <p
                        title={filePath}
                        className="text-xs text-slate-500
                        truncate mt-1"
                    >
                        {filePath}
                    </p>

                    {source.startLine != null && (
                        <div className="flex items-center gap-1
                            text-[11px] text-indigo-400 mt-1.5"
                        >
                            <Hash size={11} />

                            Lines {source.startLine}
                            {source.endLine != null
                                ? `–${source.endLine}`
                                : ""}
                        </div>
                    )}
                </div>

                <ChevronDown
                    size={17}
                    className="text-slate-500 shrink-0
                    group-open:rotate-180 transition-transform"
                />
            </summary>

            <div className="px-3 pb-3 border-t border-white/5">
                {source.content ? (
                    <CodeBlock
                        code={source.content}
                        language={language}
                    />
                ) : (
                    <p className="text-xs text-slate-500 py-3">
                        No source preview available.
                    </p>
                )}
            </div>
        </details>
    );
}