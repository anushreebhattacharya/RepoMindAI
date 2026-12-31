import { BrainCircuit } from "lucide-react";

export default function Loader({
    text = "Loading..."
}) {
    return (
        <div
            role="status"
            aria-live="polite"
            className="flex flex-col items-center
            justify-center gap-4 py-16 px-4"
        >
            <div className="relative w-20 h-20
                flex items-center justify-center"
            >
                <div className="absolute inset-0
                    rounded-full border-2 border-indigo-500/10"
                />

                <div className="absolute inset-0
                    rounded-full border-2 border-transparent
                    border-t-indigo-400 border-b-cyan-400
                    animate-spin"
                />

                <div className="absolute inset-3
                    rounded-full bg-indigo-500/20 blur-xl"
                />

                <div className="relative w-12 h-12 rounded-xl
                    bg-linear-to-br from-indigo-500/20
                    to-violet-500/20
                    border border-indigo-400/20
                    flex items-center justify-center"
                >
                    <BrainCircuit
                        size={26}
                        className="text-indigo-300 animate-pulse"
                    />
                </div>
            </div>

            <div className="text-center">
                <p className="text-sm font-medium text-indigo-200">
                    {text}
                </p>

                <p className="text-xs text-slate-500 mt-2">
                    Please wait a moment
                </p>
            </div>

            <div className="flex items-center gap-1.5 mt-1">
                <span className="w-1.5 h-1.5 rounded-full
                    bg-indigo-400 animate-bounce
                    [animation-delay:-0.3s]"
                />

                <span className="w-1.5 h-1.5 rounded-full
                    bg-violet-400 animate-bounce
                    [animation-delay:-0.15s]"
                />

                <span className="w-1.5 h-1.5 rounded-full
                    bg-cyan-400 animate-bounce"
                />
            </div>
        </div>
    );
}