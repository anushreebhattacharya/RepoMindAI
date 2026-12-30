
import { useState } from "react";

const ChatInput = ({ onSend, loading = false }) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || loading) return;

    onSend(trimmedMessage);
    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-end gap-3 p-3 bg-white border border-gray-200 rounded-xl shadow-sm"
    >
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
          }
        }}
        placeholder="Ask anything about your codebase..."
        rows={1}
        disabled={loading}
        className="flex-1 resize-none outline-none bg-transparent text-gray-800 placeholder-gray-400 p-2 max-h-32"
      />

      <button
        type="submit"
        disabled={!message.trim() || loading}
        className="px-5 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        {loading ? "Thinking..." : "Send"}
      </button>
    </form>
  );
};

export default ChatInput;
