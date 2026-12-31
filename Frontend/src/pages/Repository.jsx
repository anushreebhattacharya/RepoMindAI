
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

import {
    ArrowLeft,
    AlertCircle,
    Loader2
} from "lucide-react";

import {
    getRepository,
    deleteRepository
} from "../services/repositoryService";

import { createChat } from "../services/chatService";
import { errorMessage } from "../services/api";

import RepoDetails from "../components/Repository/RepoDetails";

export default function Repository() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [repository, setRepository] = useState(null);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        let active = true;

        setRepository(null);
        setError("");

        getRepository(id)
            .then((data) => {
                if (active) setRepository(data);
            })
            .catch((err) => {
                if (active) setError(errorMessage(err));
            });

        return () => {
            active = false;
        };
    }, [id]);

    const handleChat = async () => {
        setBusy(true);
        setError("");

        try {
            const chat = await createChat(id);

            navigate(`/chat/${chat._id}`);
        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setBusy(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm("Delete this repository and its chats?")) {
            return;
        }

        setBusy(true);
        setError("");

        try {
            await deleteRepository(id);

            navigate("/dashboard");
        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="mx-auto max-w-6xl space-y-6 pb-10">

            {/* Back Button */}
            <Link
                to="/dashboard"
                className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 transition-all hover:border-indigo-500/30 hover:bg-indigo-500/10 hover:text-indigo-300"
            >
                <ArrowLeft
                    size={17}
                    className="transition-transform group-hover:-translate-x-1"
                />

                Back to Dashboard
            </Link>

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

            {/* Repository Content */}
            {repository ? (

                <RepoDetails
                    repository={repository}
                    busy={busy}
                    onChat={handleChat}
                    onDelete={handleDelete}
                />

            ) : (

                !error && (
                    <div
                        role="status"
                        className="flex min-h-[50vh] flex-col items-center justify-center gap-5"
                    >

                        <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/10 p-5">

                            <Loader2
                                size={38}
                                className="animate-spin text-indigo-400"
                            />

                        </div>

                        <h2 className="text-lg font-semibold text-white">
                            Loading Repository
                        </h2>

                        <p className="text-sm text-slate-400">
                            Fetching your codebase information...
                        </p>

                    </div>
                )

            )}

        </div>
    );
}
