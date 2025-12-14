import { Chat } from "@/components/chat/chat";

export default function ChatPage() {
    return (
        <div className="container mx-auto py-10 max-w-4xl">
            <h1 className="text-3xl font-bold mb-6">Community Chat</h1>
            <Chat />
        </div>
    );
}
