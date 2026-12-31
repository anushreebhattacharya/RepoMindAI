import { useState, useRef } from "react";

import Button from "../common/Button";
import { errorMessage } from "../../services/api";

export default function RepoUpload({ onUpload }) {
    const [file, setFile] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    const inputRef = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!file) return;

        if (!/\.zip$/i.test(file.name)) {
            setError("Please select a ZIP file");
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            setError("Maximum file size is 10 MB");
            return;
        }

        setBusy(true);
        setError("");

        try {
            await onUpload(file);

            setFile(null);
            inputRef.current.value = "";
        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setBusy(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="border-2 border-dashed border-indigo-300 rounded-xl p-6 space-y-4 bg-white"
        >
            <h2 className="font-bold text-xl">
                Upload Repository
            </h2>

            <p className="text-gray-500">
                Upload your source code as a ZIP file.
                Maximum size: 10 MB.
            </p>

            <input
                ref={inputRef}
                type="file"
                accept=".zip"
                disabled={busy}
                onChange={(e) =>
                    setFile(e.target.files[0] || null)
                }
            />

            {file && (
                <p className="text-sm text-gray-600">
                    {file.name} — {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
            )}

            <Button
                type="submit"
                disabled={busy || !file}
            >
                {busy
                    ? "Indexing Repository..."
                    : "Upload Repository"}
            </Button>

            {error && (
                <p role="alert" className="text-red-600">
                    {error}
                </p>
            )}
        </form>
    );
}