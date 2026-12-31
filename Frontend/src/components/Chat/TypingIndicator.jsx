export default function TypingIndicator() {
    return (
        <div
            role="status"
            className="flex items-center gap-2 p-4 text-indigo-600"
        >
            <span className="animate-bounce">●</span>
            <span className="animate-bounce">●</span>
            <span className="animate-bounce">●</span>

            <span>RepoMindAI is thinking...</span>
        </div>
    );
}