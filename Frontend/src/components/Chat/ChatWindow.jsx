import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";

export default function ChatWindow({
    repositoryName,
    messages = [],
    onSend,
    loading
}) {
    return (
        <section className="max-w-4xl mx-auto space-y-4">
            <div className="border rounded-xl bg-white p-4">
                <h1 className="text-2xl font-bold">
                    {repositoryName || "Repository Chat"}
                </h1>

                <p className="text-gray-500">
                    Ask anything about your codebase
                </p>
            </div>

            <div className="min-h-64 max-h-[65vh] overflow-auto space-y-3">
                {!messages.length && (
                    <div className="text-center py-16">
                        <h2 className="text-xl font-semibold">
                            How can I help you?
                        </h2>

                        <p className="text-gray-500">
                            Ask a question about your repository.
                        </p>
                    </div>
                )}

                {messages.map((message, index) => (
                    <ChatMessage
                        key={message._id || index}
                        message={message}
                    />
                ))}

                {loading && <TypingIndicator />}
            </div>

            <ChatInput
                onSend={onSend}
                loading={loading}
            />
        </section>
    );
}