import { NavLink } from "react-router-dom";

import {
    FolderGit2,
    MessageSquare,
    Trash2,
    History,
    ChevronRight,
    Sparkles
} from "lucide-react";

export default function Sidebar({
    chats = [],
    onDelete
}) {
    return (
        <aside className="flex w-full flex-col gap-6 rounded-2xl border border-white/10 bg-[#172033]/70 p-4 shadow-xl shadow-black/10 backdrop-blur-xl">

            {/* Repository navigation */}

            <NavLink
                to="/dashboard"
                className="group flex items-center gap-3 rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-3 text-indigo-300 transition-all duration-300 hover:bg-indigo-500/20"
            >

                <div className="rounded-lg bg-indigo-500/15 p-2">

                    <FolderGit2 size={20} />

                </div>

                <span className="flex-1 text-sm font-semibold">
                    Repositories
                </span>

                <ChevronRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                />

            </NavLink>

            {/* Chat history heading */}

            <div>

                <div className="mb-4 flex items-center justify-between px-1">

                    <div className="flex items-center gap-2">

                        <History
                            size={16}
                            className="text-violet-400"
                        />

                        <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                            Chat History
                        </h2>

                    </div>

                    <span className="rounded-lg bg-white/5 px-2 py-1 text-xs text-slate-400">
                        {chats.length}
                    </span>

                </div>

                {/* Empty state */}

                {chats.length === 0 && (

                    <div className="rounded-xl border border-dashed border-white/10 px-4 py-8 text-center">

                        <MessageSquare
                            size={26}
                            className="mx-auto mb-3 text-slate-600"
                        />

                        <p className="text-sm text-slate-400">
                            No conversations yet
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                            Start exploring your codebase.
                        </p>

                    </div>

                )}

                {/* Conversation list */}

                <div className="max-h-[55vh] space-y-2 overflow-y-auto">

                    {chats.map((chat) => (

                        <div
                            key={chat._id}
                            className="group flex items-center gap-1"
                        >

                            <NavLink
                                to={`/chat/${chat._id}`}
                                title={chat.title}
                                className={({ isActive }) =>
                                    `flex min-w-0 flex-1 items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-200
                                    ${
                                        isActive
                                            ? "border border-indigo-500/20 bg-indigo-500/15 text-indigo-300"
                                            : "border border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-100"
                                    }`
                                }
                            >

                                <MessageSquare
                                    size={17}
                                    className="shrink-0"
                                />

                                <span className="truncate">
                                    {chat.title}
                                </span>

                            </NavLink>

                            {onDelete && (

                                <button
                                    onClick={() => onDelete(chat._id)}
                                    aria-label={`Delete ${chat.title}`}
                                    title="Delete conversation"
                                    className="shrink-0 cursor-pointer rounded-lg p-2 text-slate-500 transition-all hover:bg-rose-500/10 hover:text-rose-400"
                                >

                                    <Trash2 size={16} />

                                </button>

                            )}

                        </div>

                    ))}

                </div>

            </div>

            {/* AI information card */}

            <div className="mt-auto rounded-xl border border-violet-500/20 bg-linear-to-br from-indigo-500/10 to-violet-500/10 p-4">

                <div className="mb-2 flex items-center gap-2">

                    <Sparkles
                        size={18}
                        className="text-violet-400"
                    />

                    <p className="text-sm font-semibold text-violet-300">
                        Powered by AI
                    </p>

                </div>

                <p className="text-xs leading-relaxed text-slate-400">
                    Understand complex codebases with intelligent
                    repository analysis and contextual answers.
                </p>

            </div>

        </aside>
    );
}