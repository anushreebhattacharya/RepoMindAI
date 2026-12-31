
import {
    FolderGit2,
    FolderOpen,
    Clock3
} from "lucide-react";

import RepoList from "../Repository/RepoList";

export default function RecentRepositories({
    repositories = []
}) {
    const recentRepositories = repositories.slice(0, 6);

    return (
        <section className="space-y-5">

            {/* Section Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">

                <div className="flex items-center gap-3">

                    <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-3">

                        <FolderGit2
                            size={22}
                            className="text-indigo-400"
                        />

                    </div>

                    <div>

                        <h2 className="text-xl font-bold text-white">
                            Recent Repositories
                        </h2>

                        <p className="mt-1 text-sm text-slate-400">
                            Access your recent codebases.
                        </p>

                    </div>

                </div>

                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400">

                    <Clock3 size={14} />

                    Showing {recentRepositories.length}

                </div>

            </div>

            {/* Repositories */}
            {recentRepositories.length > 0 ? (

                <RepoList
                    repositories={recentRepositories}
                />

            ) : (

                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#172033]/50 px-6 py-12 text-center">

                    <div className="mb-4 rounded-2xl bg-indigo-500/10 p-4">

                        <FolderOpen
                            size={32}
                            className="text-indigo-400"
                        />

                    </div>

                    <h3 className="font-semibold text-white">
                        No recent repositories
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                        Your uploaded repositories will appear here.
                    </p>

                </div>

            )}

        </section>
    );
}
