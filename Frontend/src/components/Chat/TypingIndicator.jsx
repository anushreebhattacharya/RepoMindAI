import { BrainCircuit, Sparkles } from "lucide-react";

export default function TypingIndicator() {
    return (
        <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-3 sm:gap-4"
        >
            <div className="w-10 h-10 rounded-xl
                bg-linear-to-br from-indigo-500 to-violet-600
                flex items-center justify-center shrink-0
                shadow-lg shadow-indigo-500/20"
            >
                <BrainCircuit size={21} className="text-white" />
            </div>

            <div>
                <p className="text-sm font-semibold
                    text-white mb-2"
                >
                    RepoMindAI
                </p>

                <div className="inline-flex flex-col gap-3
                    rounded-2xl rounded-tl-sm
                    border border-white/10
                    bg-[#172033] px-5 py-4"
                >
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full
                                bg-indigo-400 animate-bounce
                                [animation-delay:-0.3s]"
                            />

                            <span className="w-2 h-2 rounded-full
                                bg-violet-400 animate-bounce
                                [animation-delay:-0.15s]"
                            />

                            <span className="w-2 h-2 rounded-full
                                bg-cyan-400 animate-bounce"
                            />
                        </div>

                        <span className="text-sm text-slate-300">
                            Thinking...
                        </span>
                    </div>

                    <div className="flex items-center gap-1.5
                        text-xs text-slate-500"
                    >
                        <Sparkles
                            size={13}
                            className="text-indigo-400 animate-pulse"
                        />

                        Generating a response
                    </div>
                </div>
            </div>
        </div>
    );
}