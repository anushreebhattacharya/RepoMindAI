import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, AlertCircle } from "lucide-react";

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
    const [pendingQuestion, setPendingQuestion] = useState("");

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
        setPendingQuestion(question);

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
            setPendingQuestion("");
            setBusy(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-5">

            <Link
                to="/dashboard"
                className="inline-flex items-center gap-2
                text-sm text-slate-400 hover:text-indigo-400
                transition-colors"
            >
                <ArrowLeft size={17} />
                Back to Dashboard
            </Link>

            {error && (
                <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl
                    border border-red-500/20 bg-red-500/10
                    p-4 text-sm text-red-300"
                >
                    <AlertCircle size={20} className="shrink-0" />
                    <p>{error}</p>
                </div>
            )}

            {chat ? (
                <ChatWindow
                    repositoryName={chat.repository?.name}
                    messages={[
                        ...(chat.messages || []),
                        ...(pendingQuestion
                            ? [{
                                _id: "pending",
                                role: "user",
                                content: pendingQuestion
                            }]
                            : [])
                    ]}
                    onSend={handleSend}
                    loading={busy}
                />
            ) : (
                !error && <Loader />
            )}
        </div>
    );
}

export default function Chat() {
    const { id } = useParams();

    return <Conversation key={id} id={id} />;
}