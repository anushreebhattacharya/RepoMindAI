
import { useEffect, useState } from "react";

import {
    FolderGit2,
    FileCode2,
    MessageSquare,
    LayoutDashboard,
    Sparkles,
    AlertCircle,
    UploadCloud,
    FolderOpen,
    Loader2
} from "lucide-react";

import useRepositories from "../hooks/useRepositories";
import RepoUpload from "../components/Repository/RepoUpload";
import RepoList from "../components/Repository/RepoList";
import StatsCard from "../components/Dashboard/statsCard";
import Sidebar from "../components/common/Sidebar";

import {
    getChats,
    deleteChat
} from "../services/chatService";

import { errorMessage } from "../services/api";

export default function Dashboard() {
    const {
        repositories,
        refresh,
        upload
    } = useRepositories();

    const [chats, setChats] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            refresh(),
            getChats().then(setChats)
        ])
            .catch((err) => setError(errorMessage(err)))
            .finally(() => setLoading(false));
    }, [refresh]);

    const removeChat = async (id) => {
        if (!confirm("Delete this chat?")) return;

        try {
            await deleteChat(id);

            setChats((previous) =>
                previous.filter((chat) => chat._id !== id)
            );
        } catch (err) {
            setError(errorMessage(err));
        }
    };

    const totalFiles = repositories.reduce(
        (total, repo) =>
            total + (repo.totalFiles || 0),
        0
    );

    return (
        <div className="grid items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">

            {/* Sidebar */}
            <aside className="min-w-0 lg:sticky lg:top-24">
                <Sidebar
                    chats={chats}
                    onDelete={removeChat}
                />
            </aside>

            {/* Main Dashboard */}
            <section className="min-w-0 space-y-8">

                {/* Dashboard Header */}
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-linear-to-br from-indigo-950/70 via-[#172033] to-violet-950/40 p-6 sm:p-8">

                    <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full bg-indigo-500/15 blur-[80px]" />

                    <div className="relative space-y-4">

                        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1.5 text-xs font-medium text-indigo-300">

                            <LayoutDashboard size={14} />

                            Workspace Overview

                        </div>

                        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">

                            Your{" "}

                            <span className="bg-linear-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                                Dashboard
                            </span>

                        </h1>

                        <p className="max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
                            Manage your repositories, explore indexed
                            source code and interact with your
                            AI-powered codebase assistant.
                        </p>

                        <div className="flex items-center gap-2 text-xs text-slate-400">

                            <Sparkles
                                size={15}
                                className="text-violet-400"
                            />

                            Powered by Retrieval-Augmented Generation

                        </div>

                    </div>
                </div>

                {/* Error Message */}
                {error && (
                    <div
                        role="alert"
                        className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400"
                    >
                        <AlertCircle
                            size={20}
                            className="shrink-0"
                        />

                        {error}
                    </div>
                )}

                {/* Statistics */}
                <div className="grid gap-4 sm:grid-cols-3">

                    <StatsCard
                        title="Repositories"
                        value={loading ? "—" : repositories.length}
                        icon={FolderGit2}
                        description="Uploaded codebases"
                        color="indigo"
                    />

                    <StatsCard
                        title="Indexed Files"
                        value={loading ? "—" : totalFiles}
                        icon={FileCode2}
                        description="Files available for retrieval"
                        color="violet"
                    />

                    <StatsCard
                        title="AI Chats"
                        value={loading ? "—" : chats.length}
                        icon={MessageSquare}
                        description="Codebase conversations"
                        color="cyan"
                    />

                </div>

                {/* Upload Repository */}
                <section className="space-y-5 rounded-2xl border border-white/10 bg-[#172033]/70 p-5 sm:p-7">

                    <div className="flex items-center gap-4">

                        <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-3">

                            <UploadCloud
                                size={25}
                                className="text-indigo-400"
                            />

                        </div>

                        <div>

                            <h2 className="text-lg font-semibold text-white sm:text-xl">
                                Upload Repository
                            </h2>

                            <p className="mt-1 text-sm text-slate-400">
                                Add a new codebase to your AI workspace.
                            </p>

                        </div>

                    </div>

                    <RepoUpload onUpload={upload} />

                </section>

                {/* Repository Listing */}
                <section className="space-y-5">

                    <div className="flex flex-wrap items-center justify-between gap-3">

                        <div>

                            <h2 className="text-xl font-bold text-white sm:text-2xl">
                                Your Repositories
                            </h2>

                            <p className="mt-1 text-sm text-slate-400">
                                Explore and manage your uploaded codebases.
                            </p>

                        </div>

                        <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300">
                            {repositories.length} repositories
                        </span>

                    </div>

                    {loading ? (

                        <div
                            role="status"
                            className="flex min-h-48 flex-col items-center justify-center gap-4 rounded-2xl border border-white/10 bg-[#172033]/50"
                        >

                            <Loader2
                                size={32}
                                className="animate-spin text-indigo-400"
                            />

                            <p className="text-sm text-slate-400">
                                Loading your repositories...
                            </p>

                        </div>

                    ) : repositories.length === 0 ? (

                        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#172033]/40 px-6 py-14 text-center">

                            <div className="mb-5 rounded-2xl bg-indigo-500/10 p-5">

                                <FolderOpen
                                    size={38}
                                    className="text-indigo-400"
                                />

                            </div>

                            <h3 className="text-lg font-semibold text-white">
                                No repositories yet
                            </h3>

                            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
                                Upload your first repository to start
                                exploring your source code with AI.
                            </p>

                        </div>

                    ) : (

                        <RepoList repositories={repositories} />

                    )}

                </section>

            </section>

        </div>
    );
}
