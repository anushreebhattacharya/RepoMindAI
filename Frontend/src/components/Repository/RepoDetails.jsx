
import {
    FolderGit2,
    FileCode2,
    Layers,
    Activity,
    BrainCircuit,
    Trash2,
    ArrowRight,
    Loader2,
    AlertCircle,
    CheckCircle2,
    Sparkles
} from "lucide-react";

import FileExplorer from "./FileExplorer";
import StatsCard from "../Dashboard/statsCard";

export default function RepoDetails({
    repository,
    onChat,
    onDelete,
    busy
}) {
    const status = repository.ingestionStatus;
    const isCompleted = status === "completed";
    const isProcessing = status === "processing";

    const statusClass = isCompleted
        ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
        : isProcessing
        ? "border-amber-500/20 bg-amber-500/10 text-amber-400"
        : status === "failed"
        ? "border-red-500/20 bg-red-500/10 text-red-400"
        : "border-white/10 bg-white/5 text-slate-400";

    return (
        <section className="space-y-7">

            {/* Repository Header */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-linear-to-br from-indigo-950/60 via-[#172033] to-violet-950/40 p-6 sm:p-8">

                <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full bg-indigo-500/15 blur-[80px]" />

                <div className="relative space-y-5">

                    <div className="flex flex-wrap items-center justify-between gap-4">

                        <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/10 p-4">

                            <FolderGit2
                                size={34}
                                className="text-indigo-400"
                            />

                        </div>

                        <span
                            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium capitalize ${statusClass}`}
                        >

                            {isCompleted ? (
                                <CheckCircle2 size={16} />
                            ) : isProcessing ? (
                                <Loader2
                                    size={16}
                                    className="animate-spin"
                                />
                            ) : (
                                <Activity size={16} />
                            )}

                            {status || "Unknown"}

                        </span>

                    </div>

                    <div className="space-y-3">

                        <p className="text-sm font-medium text-indigo-400">
                            Repository Overview
                        </p>

                        <h1 className="break-all text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            {repository.name}
                        </h1>

                        <p className="max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
                            Explore your indexed source code, inspect
                            repository information and ask intelligent
                            questions about your codebase.
                        </p>

                    </div>

                </div>

            </div>

            {/* Repository Statistics */}
            <div className="grid gap-4 sm:grid-cols-3">

                <StatsCard
                    title="Indexed Files"
                    value={repository.totalFiles ?? 0}
                    icon={FileCode2}
                    description="Source files in this repository"
                    color="indigo"
                />

                <StatsCard
                    title="Total Chunks"
                    value={repository.totalChunks ?? 0}
                    icon={Layers}
                    description="Generated code chunks"
                    color="violet"
                />

                <StatsCard
                    title="Indexing Status"
                    value={
                        isCompleted
                            ? "Ready"
                            : isProcessing
                            ? "Indexing"
                            : status || "Unknown"
                    }
                    icon={Activity}
                    description="Repository ingestion status"
                    color="cyan"
                />

            </div>

            {/* Repository Error */}
            {repository.errorMessage && (
                <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400"
                >

                    <AlertCircle
                        size={20}
                        className="shrink-0"
                    />

                    {repository.errorMessage}

                </div>
            )}

            {/* AI Assistant Section */}
            <div className="relative overflow-hidden rounded-2xl border border-indigo-500/20 bg-linear-to-r from-indigo-950/50 via-[#172033] to-violet-950/40 p-6 sm:p-8">

                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

                    <div className="flex items-start gap-4">

                        <div className="shrink-0 rounded-2xl bg-linear-to-br from-indigo-600 to-violet-600 p-4 shadow-lg shadow-indigo-500/20">

                            <BrainCircuit
                                size={30}
                                className="text-white"
                            />

                        </div>

                        <div className="space-y-2">

                            <div className="flex items-center gap-2 text-xs font-medium text-violet-400">

                                <Sparkles size={14} />

                                AI-Powered Assistant

                            </div>

                            <h2 className="text-xl font-bold text-white">
                                Chat with your codebase
                            </h2>

                            <p className="max-w-md text-sm leading-relaxed text-slate-400">
                                Ask questions, understand complex logic
                                and discover relevant source files.
                            </p>

                        </div>

                    </div>

                    <button
                        type="button"
                        disabled={busy || !isCompleted}
                        onClick={onChat}
                        className="group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
                    >

                        <MessageIcon busy={busy} />

                        Start AI Chat

                        <ArrowRight
                            size={17}
                            className="transition-transform group-hover:translate-x-1"
                        />

                    </button>

                </div>

                {!isCompleted && (
                    <p className="mt-5 text-xs text-amber-400">
                        AI chat becomes available after repository indexing
                        is completed successfully.
                    </p>
                )}

            </div>

            {/* File Explorer */}
            <FileExplorer files={repository.files || []} />

            {/* Danger Zone */}
            <div className="rounded-2xl border border-red-500/15 bg-red-500/5 p-5 sm:p-7">

                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                    <div className="space-y-2">

                        <h2 className="flex items-center gap-2 text-lg font-semibold text-red-400">

                            <AlertCircle size={20} />

                            Danger Zone

                        </h2>

                        <p className="max-w-lg text-sm leading-relaxed text-slate-400">
                            Permanently delete this repository and its
                            associated AI conversations. This action
                            cannot be undone.
                        </p>

                    </div>

                    <button
                        type="button"
                        disabled={busy || isProcessing}
                        onClick={onDelete}
                        className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-400 transition-all hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                    >

                        <Trash2 size={17} />

                        Delete Repository

                    </button>

                </div>

            </div>

        </section>
    );
}

function MessageIcon({ busy }) {
    return busy ? (
        <Loader2
            size={18}
            className="animate-spin"
        />
    ) : (
        <BrainCircuit size={18} />
    );
}
