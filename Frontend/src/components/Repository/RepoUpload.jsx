
import { useState, useRef } from "react";

import {
    CloudUpload,
    FolderOpen,
    FileArchive,
    Upload,
    X,
    Loader2,
    AlertCircle,
    Info
} from "lucide-react";

import { errorMessage } from "../../services/api";

export default function RepoUpload({ onUpload }) {
    const [file, setFile] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [dragging, setDragging] = useState(false);

    const inputRef = useRef(null);

    const selectFile = (selectedFile) => {
        if (!selectedFile || busy) return;

        setError("");

        if (!/\.zip$/i.test(selectedFile.name)) {
            setFile(null);
            setError("Please select a ZIP file");

            if (inputRef.current) {
                inputRef.current.value = "";
            }

            return;
        }

        if (selectedFile.size > 10 * 1024 * 1024) {
            setFile(null);
            setError("Maximum file size is 10 MB");

            if (inputRef.current) {
                inputRef.current.value = "";
            }

            return;
        }

        setFile(selectedFile);
    };

    const removeFile = () => {
        setFile(null);
        setError("");

        if (inputRef.current) {
            inputRef.current.value = "";
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();

        if (!busy) {
            setDragging(true);
        }
    };

    const handleDragLeave = (e) => {
        e.preventDefault();

        if (!e.currentTarget.contains(e.relatedTarget)) {
            setDragging(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragging(false);

        if (busy) return;

        if (e.dataTransfer.files.length > 1) {
            setError("Please upload one ZIP file at a time");
            return;
        }

        selectFile(e.dataTransfer.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!file || busy) return;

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

            if (inputRef.current) {
                inputRef.current.value = "";
            }
        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setBusy(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5"
        >

            {/* Hidden File Input */}
            <input
                ref={inputRef}
                type="file"
                accept=".zip"
                disabled={busy}
                aria-label="Select repository ZIP file"
                className="hidden"
                onChange={(e) =>
                    selectFile(e.target.files[0])
                }
            />

            {/* Drag and Drop Area */}
            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-10 text-center transition-all duration-300 ${
                    dragging
                        ? "border-indigo-400 bg-indigo-500/15"
                        : "border-indigo-500/25 bg-[#0B1120]/60 hover:border-indigo-500/50 hover:bg-indigo-500/5"
                } ${
                    busy
                        ? "opacity-60"
                        : ""
                }`}
            >

                <div className="mb-5 rounded-2xl border border-indigo-500/20 bg-indigo-500/10 p-5">

                    <CloudUpload
                        size={40}
                        className="text-indigo-400"
                    />

                </div>

                <h3 className="text-lg font-semibold text-white sm:text-xl">

                    {dragging
                        ? "Drop your ZIP file here"
                        : "Drag and drop your repository"}

                </h3>

                <p className="mt-2 text-sm text-slate-400">
                    or browse files from your device
                </p>

                <button
                    type="button"
                    disabled={busy}
                    onClick={() => inputRef.current?.click()}
                    className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/15 px-5 py-3 text-sm font-semibold text-indigo-300 transition-all hover:bg-indigo-600 hover:text-white disabled:cursor-not-allowed"
                >

                    <FolderOpen size={18} />

                    Browse Files

                </button>

                <p className="mt-5 text-xs text-slate-500">
                    Supported format: ZIP · Maximum size: 10 MB
                </p>

            </div>

            {/* Selected File Preview */}
            {file && (
                <div className="flex items-center gap-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4">

                    <div className="shrink-0 rounded-xl bg-violet-500/10 p-3">

                        <FileArchive
                            size={25}
                            className="text-violet-400"
                        />

                    </div>

                    <div className="min-w-0 flex-1">

                        <p className="break-all text-sm font-semibold text-white">
                            {file.name}
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                            {" · "}ZIP Archive
                        </p>

                    </div>

                    <button
                        type="button"
                        aria-label="Remove selected file"
                        disabled={busy}
                        onClick={removeFile}
                        className="shrink-0 cursor-pointer rounded-lg p-2 text-slate-500 transition-colors hover:bg-red-500/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
                    >

                        <X size={19} />

                    </button>

                </div>
            )}

            {/* Indexing State */}
            {busy && (
                <div
                    role="status"
                    className="space-y-4 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4"
                >

                    <div className="flex items-center gap-3">

                        <Loader2
                            size={23}
                            className="shrink-0 animate-spin text-indigo-400"
                        />

                        <div>

                            <p className="text-sm font-semibold text-indigo-300">
                                Processing your repository...
                            </p>

                            <p className="mt-1 text-xs leading-relaxed text-slate-400">
                                Uploading and indexing your source code.
                                Please wait.
                            </p>

                        </div>

                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-white/5">

                        <div className="h-full w-full animate-pulse rounded-full bg-linear-to-r from-indigo-500 via-violet-500 to-cyan-400" />

                    </div>

                    <p className="text-xs text-slate-500">
                        Processing time depends on repository size.
                    </p>

                </div>
            )}

            {/* Error Message */}
            {error && (
                <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400"
                >

                    <AlertCircle
                        size={19}
                        className="shrink-0"
                    />

                    {error}

                </div>
            )}

            {/* Submit Button */}
            <button
                type="submit"
                disabled={busy || !file}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/15 transition-all hover:brightness-110 hover:shadow-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-50"
            >

                {busy ? (
                    <>
                        <Loader2
                            size={19}
                            className="animate-spin"
                        />

                        Indexing Repository...
                    </>
                ) : (
                    <>
                        <Upload size={19} />

                        Upload & Index Repository
                    </>
                )}

            </button>

            {/* Information */}
            <div className="flex items-start gap-2 text-xs leading-relaxed text-slate-500">

                <Info
                    size={15}
                    className="mt-0.5 shrink-0 text-indigo-400"
                />

                Your repository will be processed into searchable
                code embeddings for AI-powered retrieval and analysis.

            </div>

        </form>
    );
}
