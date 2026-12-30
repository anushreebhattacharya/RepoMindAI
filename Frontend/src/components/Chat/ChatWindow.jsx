import ChatWindow from "./components/Chat/ChatWindow";

<ChatWindow
  repositoryName="My Repository"
  messages={messages}
  onSend={handleSendMessage}
  loading={loading}
/>