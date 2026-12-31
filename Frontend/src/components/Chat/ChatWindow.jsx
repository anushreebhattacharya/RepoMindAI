import { useEffect, useRef } from "react";
import {
    BrainCircuit,
    GitBranch,
    Sparkles,
    Code2,
    Network,
    Bug,
    FileSearch,
    Database
} from "lucide-react";

import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";

const suggestions = [
    {
        icon: Network,
        title: "Understand architecture",
        description: "Explore how the project is structured",
        question: "Explain the overall architecture of this codebase.",
        color: "text-indigo-400 bg-indigo-500/10"
    },
    {
        icon: Code2,
        title: "Explain the code",
        description: "Understand important functions",
        question: "Explain the main functions and modules in this repository.",
        color: "text-violet-400 bg-violet-500/10"
    },
    {
        icon: Bug,
        title: "Find potential issues",
        description: "Identify bugs and improvements",
        question: "Identify potential bugs and suggest improvements in this codebase.",
        color: "text-rose-400 bg-rose-500/10"
    },
    {
        icon: FileSearch,
        title: "Explore the repository",
        description: "Discover important files",
        question: "What are the most important files in this repository and what do they do?",
        color: "text-cyan-400 bg-cyan-500/10"
    }
];

export default function ChatWindow({
    repositoryName,
    messages = [],
    onSend,
    loading
}) {
    const scrollRef = useRef(null);

    useEffect(() => {
        const container = scrollRef.current;

        if (container) {
            container.scrollTo({
                top: container.scrollHeight,
                behavior: "smooth"
            });
        }
    }, [messages.length, loading]);

    return (
        <section
            className="flex flex-col min-w-0
            h-[calc(100dvh-170px)] min-h-[500px]
            rounded-2xl border border-white/10
            bg-[#0B1120]/80 overflow-hidden shadow-2xl"
        >
            {/* Chat header */}

            <header className="flex items-center justify-between
                gap-3 px-4 sm:px-6 py-4
                border-b border-white/10 bg-[#172033]/70"
            >
                <div className="flex items-center gap-3 min-w-0">

                    <div className="w-11 h-11 rounded-xl
                        bg-linear-to-br from-indigo-500 to-violet-600
                        flex items-center justify-center shrink-0
                        shadow-lg shadow-indigo-500/20"
                    >
                        <BrainCircuit size={24} className="text-white" />
                    </div>

                    <div className="min-w-0">
                        <h1 className="font-semibold text-white truncate">
                            {repositoryName || "Repository Chat"}
                        </h1>

                        <div className="flex items-center gap-1.5
                            text-xs text-slate-400 mt-1"
                        >
                            <GitBranch size={13} />
                            Repository AI Assistant
                        </div>
                    </div>
                </div>

                <div className="hidden sm:flex items-center gap-2
                    rounded-full border border-emerald-500/20
                    bg-emerald-500/5 px-3 py-1.5
                    text-xs text-emerald-400 shrink-0"
                >
                    <span className="w-2 h-2 rounded-full
                        bg-emerald-400 animate-pulse"
                    />
                    Chat loaded
                </div>
            </header>

            {/* Messages area */}

            <div
                ref={scrollRef}
                className="flex-1 min-h-0 overflow-y-auto
                px-4 sm:px-8 py-6"
            >
                {!messages.length && !loading && (
                    <div className="min-h-full flex flex-col
                        items-center justify-center py-8"
                    >
                        <div className="relative mb-6">
                            <div className="absolute inset-0
                                bg-indigo-500/30 blur-2xl rounded-full"
                            />

                            <div className="relative w-20 h-20
                                rounded-3xl border border-indigo-400/20
                                bg-linear-to-br from-indigo-500/20
                                to-violet-500/20 flex items-center
                                justify-center"
                            >
                                <BrainCircuit
                                    size={40}
                                    className="text-indigo-300"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-2
                            text-xs text-indigo-300 mb-3"
                        >
                            <Sparkles size={14} />
                            Your intelligent codebase assistant
                        </div>

                        <h2 className="text-2xl sm:text-4xl
                            font-bold tracking-tight text-center text-white"
                        >
                            How can I{" "}
                            <span className="bg-linear-to-r
                                from-indigo-400 via-violet-400 to-cyan-400
                                bg-clip-text text-transparent"
                            >
                                help you?
                            </span>
                        </h2>

                        <p className="text-sm text-slate-400
                            text-center max-w-md mt-4 leading-relaxed"
                        >
                            Explore your repository, understand complex
                            code and get AI-powered answers grounded
                            in your source files.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2
                            gap-3 w-full max-w-2xl mt-8"
                        >
                            {suggestions.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <button
                                        key={item.title}
                                        type="button"
                                        disabled={loading}
                                        onClick={() => onSend(item.question)}
                                        className="group flex items-start gap-3
                                        text-left p-4 rounded-xl
                                        border border-white/10
                                        bg-[#172033]/70
                                        hover:border-indigo-500/40
                                        hover:bg-indigo-500/5
                                        hover:-translate-y-0.5
                                        transition-all duration-300"
                                    >
                                        <div
                                            className={`p-2.5 rounded-lg shrink-0 ${item.color}`}
                                        >
                                            <Icon size={19} />
                                        </div>

                                        <div>
                                            <h3 className="text-sm
                                                font-semibold text-slate-100
                                                group-hover:text-indigo-300"
                                            >
                                                {item.title}
                                            </h3>

                                            <p className="text-xs
                                                text-slate-500 mt-1 leading-relaxed"
                                            >
                                                {item.description}
                                            </p>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="flex items-center gap-2
                            mt-8 text-xs text-slate-500"
                        >
                            <Database size={14} />
                            Retrieval-Augmented Generation
                        </div>
                    </div>
                )}

                <div className="max-w-4xl mx-auto space-y-7">
                    {messages.map((message, index) => (
                        <ChatMessage
                            key={message._id || index}
                            message={message}
                        />
                    ))}

                    {loading && <TypingIndicator />}
                </div>
            </div>

            {/* Message composer */}

            <footer className="border-t border-white/5
                bg-[#0B1120] px-4 sm:px-8 py-4"
            >
                <div className="max-w-4xl mx-auto">
                    <ChatInput
                        onSend={onSend}
                        loading={loading}
                    />

                    <p className="text-center text-[11px]
                        text-slate-600 mt-3"
                    >
                        RepoMindAI can make mistakes.
                        Verify important code suggestions.
                    </p>
                </div>
            </footer>
        </section>
    );
}