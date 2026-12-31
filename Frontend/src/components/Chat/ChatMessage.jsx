import CodeBlock from "./CodeBlock";
import SourceReference from "./SourceReference";

export default function ChatMessage({ message }) {
    const isUser = message.role === "user";

    return (
        <article
            className={`rounded-xl p-4 space-y-2 ${
                isUser
                    ? "bg-indigo-100 ml-8"
                    : "bg-white border mr-4"
            }`}
        >
            <strong>
                {isUser ? "You" : "RepoMindAI"}
            </strong>

            {String(message.content || "")
                .split("```")
                .map((part, index) =>
                    index % 2 ? (
                        <CodeBlock
                            key={index}
                            language={
                                part.includes("\n")
                                    ? part.split("\n")[0]
                                    : ""
                            }
                            code={
                                part.includes("\n")
                                    ? part.slice(part.indexOf("\n") + 1)
                                    : part
                            }
                        />
                    ) : (
                        <p
                            key={index}
                            className="whitespace-pre-wrap break-words"
                        >
                            {part}
                        </p>
                    )
                )}

            {message.sources?.map((source, index) => (
                <SourceReference
                    key={index}
                    source={source}
                />
            ))}
        </article>
    );
}