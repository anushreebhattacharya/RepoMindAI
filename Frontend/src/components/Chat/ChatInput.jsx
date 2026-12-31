import { useState, useRef, useEffect } from "react";
import { ArrowUp, Sparkles, LoaderCircle } from "lucide-react";

export default function ChatInput({
    onSend,
    loading = false
}) {
    const [message, setMessage] = useState("");
    const textareaRef = useRef(null);

    useEffect(() => {
        const textarea = textareaRef.current;

        if (textarea) {
            textarea.style.height = "auto";
            textarea.style.height =
                `${Math.min(textarea.scrollHeight, 150)}px`;
        }
    }, [message]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const trimmedMessage = message.trim();

        if (!trimmedMessage || loading) return;

        onSend(trimmedMessage);
        setMessage("");
    };

    return (
        <div className="space-y-3">
            <form
                onSubmit={handleSubmit}
                className="flex items-end gap-3 p-3
                bg-[#172033] border border-white/10
                rounded-2xl shadow-xl
                focus-within:border-indigo-500/60
                focus-within:ring-2 focus-within:ring-indigo-500/10
                transition-all duration-300"
            >
                <div className="hidden sm:flex items-center
                    justify-center w-10 h-10 rounded-xl
                    bg-indigo-500/10 text-indigo-400 shrink-0"
                >
                    <Sparkles size={20} />
                </div>

                <textarea
                    ref={textareaRef}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => {
                        if (
                            e.key === "Enter" &&
                            !e.shiftKey &&
                            !e.nativeEvent.isComposing
                        ) {
                            handleSubmit(e);
                        }
                    }}
                    placeholder="Ask anything about your codebase..."
                    aria-label="Your question"
                    rows={1}
                    disabled={loading}
                    className="flex-1 min-w-0 resize-none
                    outline-none bg-transparent text-slate-100
                    placeholder-slate-500 px-2 py-3
                    max-h-[150px] text-sm leading-relaxed"
                />

                <button
                    type="submit"
                    aria-label="Send message"
                    disabled={!message.trim() || loading}
                    className="flex items-center justify-center
                    w-11 h-11 shrink-0 rounded-xl
                    bg-linear-to-r from-indigo-600 to-violet-600
                    text-white shadow-lg shadow-indigo-500/20
                    hover:brightness-110 active:scale-95
                    disabled:opacity-40 disabled:cursor-not-allowed
                    transition-all"
                >
                    {loading ? (
                        <LoaderCircle
                            size={20}
                            className="animate-spin"
                        />
                    ) : (
                        <ArrowUp size={22} />
                    )}
                </button>
            </form>

            <div className="flex flex-wrap items-center
                justify-center gap-2 text-xs text-slate-500"
            >
                <span>Enter to send</span>
                <span>•</span>
                <span>Shift + Enter for a new line</span>
            </div>
        </div>
    );
}