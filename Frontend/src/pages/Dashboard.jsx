import { useEffect, useState } from "react";

import useRepositories from "../hooks/useRepositories";
import RepoUpload from "../components/Repository/RepoUpload";
import RepoList from "../components/Repository/RepoList";
import StatsCard from "../components/Dashboard/statsCard";
import Sidebar from "../components/common/Sidebar";
import Loader from "../components/common/Loader";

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

    return (
        <div className="grid gap-5 md:grid-cols-[240px_1fr]">
            <Sidebar
                chats={chats}
                onDelete={removeChat}
            />

            <section className="space-y-5">
                <h1 className="text-3xl font-bold">
                    Dashboard
                </h1>

                {error && (
                    <p role="alert" className="text-red-600">
                        {error}
                    </p>
                )}

                <div className="grid gap-3 sm:grid-cols-3">
                    <StatsCard
                        title="Repositories"
                        value={repositories.length}
                    />

                    <StatsCard
                        title="Indexed Files"
                        value={repositories.reduce(
                            (total, repo) =>
                                total + (repo.totalFiles || 0),
                            0
                        )}
                    />

                    <StatsCard
                        title="Chats"
                        value={chats.length}
                    />
                </div>

                <RepoUpload onUpload={upload} />

                <h2 className="text-xl font-bold">
                    Your Repositories
                </h2>

                {loading ? (
                    <Loader />
                ) : (
                    <RepoList repositories={repositories} />
                )}
            </section>
        </div>
    );
}