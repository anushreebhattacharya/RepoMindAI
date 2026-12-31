
import { FolderOpen } from "lucide-react";

import RepoCard from "./RepoCard";

export default function RepoList({ repositories = [] }) {
    if (!repositories.length) {
        return (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#172033]/40 px-6 py-14 text-center">

                <div className="mb-5 rounded-2xl border border-indigo-500/20 bg-indigo-500/10 p-5">

                    <FolderOpen
                        size={38}
                        className="text-indigo-400"
                    />

                </div>

                <h2 className="text-lg font-semibold text-white">
                    No repositories yet
                </h2>

                <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
                    Upload a ZIP file containing your source code
                    to start exploring with RepoMindAI.
                </p>

            </div>
        );
    }

    return (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-5">

            {repositories.map((repository) => (
                <RepoCard
                    key={repository._id}
                    repository={repository}
                />
            ))}

        </div>
    );
}
