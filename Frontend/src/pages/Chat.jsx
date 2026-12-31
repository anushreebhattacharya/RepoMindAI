import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
    getChat,
    sendMessage
} from "../services/chatService";

import { errorMessage } from "../services/api";
import ChatWindow from "../components/Chat/ChatWindow";
import Loader from "../components/common/Loader";

function Conversation({ id }) {
    const [chat, setChat] = useState(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        getChat(id)
            .then((data) => {
                if (active) setChat(data);
            })
            .catch((err) => {
                if (active) setError(errorMessage(err));
            });

        return () => {
            active = false;
        };
    }, [id]);

    const handleSend = async (question) => {
        if (busy || !question.trim()) return;

        setBusy(true);
        setError("");

        try {
            const result = await sendMessage(id, question);

            setChat((previous) => ({
                ...previous,
                messages: [
                    ...(previous.messages || []),
                    result.userMessage,
                    result.assistantMessage
                ]
            }));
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

            {chat ? (
                <ChatWindow
                    repositoryName={chat.repository?.name}
                    messages={chat.messages || []}
                    onSend={handleSend}
                    loading={busy}
                />
            ) : (
                !error && <Loader />
            )}
        </>
    );
}

export default function Chat() {
    const { id } = useParams();

    return <Conversation key={id} id={id} />;
}