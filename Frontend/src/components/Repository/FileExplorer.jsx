import { useState } from "react";

export default function FileExplorer({ files = [] }) {
    const [query, setQuery] = useState("");

    const filteredFiles = files.filter((file) =>
        file.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <section className="border rounded-xl p-4 bg-white">
            <h2 className="font-bold text-lg">
                Indexed files ({files.length})
            </h2>

            <input
                type="text"
                placeholder="Search files..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="border rounded-lg p-2 w-full my-3"
            />

            <ul className="max-h-96 overflow-auto space-y-2">
                {filteredFiles.map((file, index) => (
                    <li
                        key={index}
                        className="break-all text-sm p-2 bg-slate-50 rounded"
                    >
                        📄 {file}
                    </li>
                ))}

                {!filteredFiles.length && (
                    <p className="text-gray-500">
                        No files found
                    </p>
                )}
            </ul>
        </section>
    );
}