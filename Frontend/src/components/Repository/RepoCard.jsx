
import { Link } from "react-router-dom";

import {
    FolderGit2,
    FileCode2,
    Layers,
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    Loader2,
    AlertCircle,
    Clock3
} from "lucide-react";

import formatDate from "../../utils/formatDate";

export default function RepoCard({ repository }) {
    const status = repository.ingestionStatus;

    const statusThemes = {
        completed: {
            label: "Completed",
            icon: CheckCircle2,
            style: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
        },

        processing: {
            label: "Processing",
            icon: Loader2,
            style: "border-amber-500/20 bg-amber-500/10 text-amber-400"
        },

        failed: {
            label: "Failed",
            icon: AlertCircle,
            style: "border-red-500/20 bg-red-500/10 text-red-400"
        }
    };

    const currentStatus = statusThemes[status] || {
        label: status || "Unknown",
        icon: Clock3,
        style: "border-slate-500/20 bg-slate-500/10 text-slate-400"
    };

    const StatusIcon = currentStatus.icon;

    return (
        <Link
            to={`/repository/${repository._id}`}
            className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#172033]/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/10"
        >

            {/* Background Glow */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-indigo-500/10 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />

            <div className="relative flex flex-1 flex-col space-y-5">

                {/* Icon and Status */}
                <div className="flex flex-wrap items-center justify-between gap-3">

                    <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-3">

                        <FolderGit2
                            size={27}
                            className="text-indigo-400"
                        />

                    </div>

                    <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${currentStatus.style}`}
                    >

                        <StatusIcon
                            size={13}
                            className={
                                status === "processing"
                                    ? "animate-spin"
                                    : ""
                            }
                        />

                        {currentStatus.label}

                    </span>

                </div>

                {/* Repository Name */}
                <h3 className="break-all text-lg font-bold text-white transition-colors group-hover:text-indigo-300">
                    {repository.name}
                </h3>

                {/* Statistics */}
                <div className="grid grid-cols-2 gap-3">

                    <div className="rounded-xl border border-white/5 bg-[#0B1120]/70 p-3">

                        <div className="flex items-center gap-2 text-xs text-slate-400">

                            <FileCode2
                                size={15}
                                className="text-indigo-400"
                            />

                            Files

                        </div>

                        <p className="mt-2 text-xl font-bold text-white">
                            {repository.totalFiles ?? 0}
                        </p>

                    </div>

                    <div className="rounded-xl border border-white/5 bg-[#0B1120]/70 p-3">

                        <div className="flex items-center gap-2 text-xs text-slate-400">

                            <Layers
                                size={15}
                                className="text-violet-400"
                            />

                            Chunks

                        </div>

                        <p className="mt-2 text-xl font-bold text-white">
                            {repository.totalChunks ?? 0}
                        </p>

                    </div>

                </div>

                {/* Creation Date */}
                <div className="flex items-center gap-2 text-xs text-slate-500">

                    <CalendarDays
                        size={14}
                        className="shrink-0"
                    />

                    Created: {formatDate(repository.createdAt)}

                </div>

                {/* Footer */}
                <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/10 pt-4">

                    <span className="text-xs text-slate-400">
                        Repository details
                    </span>

                    <span className="flex items-center gap-2 text-sm font-medium text-indigo-400">

                        Explore

                        <ArrowRight
                            size={16}
                            className="transition-transform group-hover:translate-x-1"
                        />

                    </span>

                </div>

            </div>

        </Link>
    );
}
