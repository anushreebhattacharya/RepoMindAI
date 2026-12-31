import { Link } from "react-router-dom";

export default function Sidebar({
    chats = [],
    onDelete
}) {
    return (
        <aside className="border rounded-xl p-4 space-y-3">
            <Link to="/dashboard">
                Repositories
            </Link>

            <h2 className="font-bold">
                Chat history
            </h2>

            {chats.map((chat) => (
                <div
                    key={chat._id}
                    className="flex justify-between gap-2"
                >
                    <Link
                        to={`/chat/${chat._id}`}
                        className="break-all text-indigo-700"
                    >
                        {chat.title}
                    </Link>

                    {onDelete && (
                        <button
                            onClick={() => onDelete(chat._id)}
                            aria-label="Delete chat"
                        >
                            ×
                        </button>
                    )}
                </div>
            ))}
        </aside>
    );
}