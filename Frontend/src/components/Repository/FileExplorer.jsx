
import { useState } from "react";

import {
    FolderTree,
    Search,
    FileCode2,
    FileText,
    FileJson,
    FileCog,
    File,
    FolderOpen,
    X
} from "lucide-react";

export default function FileExplorer({ files = [] }) {
    const [query, setQuery] = useState("");

    const filteredFiles = files.filter((file) =>
        file.toLowerCase().includes(query.toLowerCase())
    );

    const getFileType = (file) => {
        const name = file.toLowerCase();
        const extension = name.split(".").pop();

        if (["jsx", "tsx"].includes(extension)) {
            return {
                icon: FileCode2,
                color: "text-cyan-400"
            };
        }

        if (["js", "ts"].includes(extension)) {
            return {
                icon: FileCode2,
                color: "text-yellow-400"
            };
        }

        if (["py", "java", "cpp", "c"].includes(extension)) {
            return {
                icon: FileCode2,
                color: "text-blue-400"
            };
        }

        if (extension === "json") {
            return {
                icon: FileJson,
                color: "text-violet-400"
            };
        }

        if (["html", "css", "scss"].includes(extension)) {
            return {
                icon: FileCode2,
                color: "text-orange-400"
            };
        }

        if (["md", "txt"].includes(extension)) {
            return {
                icon: FileText,
                color: "text-slate-400"
            };
        }

        if (
            name.includes("dockerfile") ||
            ["yaml", "yml", "toml", "ini"].includes(extension)
        ) {
            return {
                icon: FileCog,
                color: "text-indigo-400"
            };
        }

        return {
            icon: File,
            color: "text-slate-400"
        };
    };

    return (
        <section className="space-y-5 rounded-2xl border border-white/10 bg-[#172033]/80 p-5 sm:p-7">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">

                <div className="flex items-center gap-3">

                    <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-3">

                        <FolderTree
                            size={25}
                            className="text-indigo-400"
                        />

                    </div>

                    <div>

                        <h2 className="text-xl font-bold text-white">
                            Indexed Files
                        </h2>

                        <p className="mt-1 text-sm text-slate-400">
                            Browse your repository source files
                        </p>

                    </div>

                </div>

                <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300">
                    {files.length} files
                </span>

            </div>

            {/* Search Bar */}
            <div className="relative">

                <Search
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                    type="text"
                    aria-label="Search indexed files"
                    placeholder="Search files..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#0B1120] py-3.5 pl-12 pr-12 text-sm text-white placeholder:text-slate-500 outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                />

                {query && (
                    <button
                        type="button"
                        aria-label="Clear search"
                        onClick={() => setQuery("")}
                        className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-slate-500 hover:text-white"
                    >
                        <X size={18} />
                    </button>
                )}

            </div>

            {/* Search Results */}
            <p className="text-xs text-slate-500">
                Showing {filteredFiles.length} of {files.length} files
            </p>

            {/* File List */}
            {filteredFiles.length > 0 ? (

                <ul className="max-h-[480px] space-y-2 overflow-y-auto pr-2">

                    {filteredFiles.map((file, index) => {
                        const fileType = getFileType(file);
                        const Icon = fileType.icon;

                        return (
                            <li
                                key={`${file}-${index}`}
                                className="group flex items-center gap-3 rounded-xl border border-white/5 bg-[#0B1120]/60 px-4 py-3 transition-all hover:border-indigo-500/20 hover:bg-indigo-500/5"
                            >

                                <Icon
                                    size={19}
                                    className={`shrink-0 ${fileType.color}`}
                                />

                                <span className="min-w-0 break-all font-mono text-xs text-slate-300 sm:text-sm">
                                    {file}
                                </span>

                            </li>
                        );
                    })}

                </ul>

            ) : (

                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 py-12 text-center">

                    <FolderOpen
                        size={36}
                        className="mb-4 text-slate-600"
                    />

                    <h3 className="font-semibold text-slate-300">
                        No files found
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                        {query
                            ? "Try searching with a different file name."
                            : "No indexed files are available."}
                    </p>

                </div>

            )}

        </section>
    );
}
