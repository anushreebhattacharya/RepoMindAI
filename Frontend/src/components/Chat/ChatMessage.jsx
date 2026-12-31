import { useState } from "react";
import {
    BrainCircuit,
    UserRound,
    Copy,
    Check,
    Files
} from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import CodeBlock from "./CodeBlock";
import SourceReference from "./SourceReference";

const markdownComponents = {
    h1: ({ children }) => (
        <h1 className="text-2xl font-bold text-white mt-5 mb-3">
            {children}
        </h1>
    ),

    h2: ({ children }) => (
        <h2 className="text-xl font-semibold text-white mt-5 mb-3">
            {children}
        </h2>
    ),

    h3: ({ children }) => (
        <h3 className="text-lg font-semibold text-slate-100 mt-4 mb-2">
            {children}
        </h3>
    ),

    p: ({ children }) => (
        <p className="leading-7 mb-3 last:mb-0">
            {children}
        </p>
    ),

    strong: ({ children }) => (
        <strong className="font-semibold text-white">
            {children}
        </strong>
    ),

    ul: ({ children }) => (
        <ul className="list-disc pl-6 space-y-2 my-3">
            {children}
        </ul>
    ),

    ol: ({ children }) => (
        <ol className="list-decimal pl-6 space-y-2 my-3">
            {children}
        </ol>
    ),

    li: ({ children }) => (
        <li className="leading-7">{children}</li>
    ),

    blockquote: ({ children }) => (
        <blockquote className="border-l-4 border-indigo-500
            bg-indigo-500/5 px-4 py-3 my-4
            rounded-r-lg text-slate-400"
        >
            {children}
        </blockquote>
    ),

    a: ({ href, children }) => (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 underline
            underline-offset-4 hover:text-cyan-300"
        >
            {children}
        </a>
    ),

    hr: () => (
        <hr className="border-white/10 my-5" />
    ),

    table: ({ children }) => (
        <div className="overflow-x-auto my-4
            rounded-xl border border-white/10"
        >
            <table className="w-full text-sm text-left">
                {children}
            </table>
        </div>
    ),

    th: ({ children }) => (
        <th className="bg-white/5 p-3
            text-white font-semibold border-b border-white/10"
        >
            {children}
        </th>
    ),

    td: ({ children }) => (
        <td className="p-3 border-b border-white/5">
            {children}
        </td>
    ),

    pre: ({ children }) => {
        const props = children?.props;

        if (!props) return <pre>{children}</pre>;

        const language =
            /language-([\w+#-]+)/.exec(
                props.className || ""
            )?.[1] || "";

        return (
            <CodeBlock
                language={language}
                code={String(props.children || "").replace(/\n$/, "")}
            />
        );
    },

    code: ({ children }) => (
        <code className="px-1.5 py-0.5 rounded-md
            bg-indigo-500/10 text-indigo-300
            font-mono text-[13px] break-all"
        >
            {children}
        </code>
    )
};

export default function ChatMessage({ message }) {
    const isUser = message.role === "user";
    const [copied, setCopied] = useState(false);
    const [copyError, setCopyError] = useState(false);

    const copyResponse = async () => {
        try {
            await navigator.clipboard.writeText(
                String(message.content || "")
            );

            setCopied(true);
            setCopyError(false);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopyError(true);
        }
    };

    return (
        <article
            className={`flex items-start gap-3 sm:gap-4 ${
                isUser ? "flex-row-reverse" : ""
            }`}
        >
            <div
                className={`w-9 h-9 sm:w-10 sm:h-10
                rounded-xl flex items-center justify-center
                shrink-0 ${
                    isUser
                        ? "bg-slate-700 text-slate-200"
                        : "bg-linear-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/20"
                }`}
            >
                {isUser ? (
                    <UserRound size={19} />
                ) : (
                    <BrainCircuit size={21} />
                )}
            </div>

            <div
                className={`min-w-0 ${
                    isUser
                        ? "max-w-[85%] sm:max-w-[75%]"
                        : "flex-1"
                }`}
            >
                <div
                    className={`flex items-center gap-2 mb-2 ${
                        isUser ? "justify-end" : ""
                    }`}
                >
                    <span className="text-sm font-semibold text-white">
                        {isUser ? "You" : "RepoMindAI"}
                    </span>

                    {!isUser && (
                        <span className="text-[10px] font-medium
                            text-indigo-300 bg-indigo-500/10
                            px-2 py-0.5 rounded-full"
                        >
                            AI Assistant
                        </span>
                    )}
                </div>

                <div
                    className={`rounded-2xl p-4 sm:p-5
                    text-sm text-slate-200 wrap-break-word ${
                        isUser
                            ? "bg-indigo-500/15 border border-indigo-500/20 rounded-tr-sm"
                            : "bg-[#172033] border border-white/10 rounded-tl-sm"
                    }`}
                >
                    {isUser ? (
                        <p className="whitespace-pre-wrap leading-7">
                            {message.content}
                        </p>
                    ) : (
                        <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={markdownComponents}
                        >
                            {String(message.content || "")}
                        </ReactMarkdown>
                    )}

                    {!!message.sources?.length && (
                        <div className="mt-5 pt-4
                            border-t border-white/10 space-y-2"
                        >
                            <div className="flex items-center gap-2
                                text-sm font-semibold text-slate-300 mb-3"
                            >
                                <Files size={16} className="text-cyan-400" />
                                Source References
                                <span className="text-xs text-slate-500">
                                    ({message.sources.length})
                                </span>
                            </div>

                            {message.sources.map((source, index) => (
                                <SourceReference
                                    key={index}
                                    source={source}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {!isUser && (
                    <button
                        type="button"
                        onClick={copyResponse}
                        className="flex items-center gap-2 mt-3
                        text-xs text-slate-500 hover:text-slate-200
                        transition-colors"
                    >
                        {copied ? (
                            <Check size={14} className="text-emerald-400" />
                        ) : (
                            <Copy size={14} />
                        )}

                        {copied
                            ? "Copied!"
                            : copyError
                                ? "Copy failed. Retry"
                                : "Copy response"}
                    </button>
                )}
            </div>
        </article>
    );
}