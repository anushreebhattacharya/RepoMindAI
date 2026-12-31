import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
    getRepository,
    deleteRepository
} from "../services/repositoryService";

import { createChat } from "../services/chatService";
import { errorMessage } from "../services/api";

import RepoDetails from "../components/Repository/RepoDetails";
import Loader from "../components/common/Loader";

export default function Repository() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [repository, setRepository] = useState(null);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        let active = true;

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
        <>
            {error && (
                <p role="alert" className="text-red-600">
                    {error}
                </p>
            )}

            {repository ? (
                <RepoDetails
                    repository={repository}
                    busy={busy}
                    onChat={handleChat}
                    onDelete={handleDelete}
                />
            ) : (
                !error && <Loader />
            )}
        </>
    );
}