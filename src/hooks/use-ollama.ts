import { useState } from "react";

export type Message = {
    role: "user" | "assistant";
    content: string;
};

export const useOllama = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const sendMessage = async (content: string) => {
        setIsLoading(true);
        setError(null);

        const newMessages: Message[] = [...messages, { role: "user", content }];
        setMessages(newMessages);

        try {
            const response = await fetch("http://localhost:11434/api/chat", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    model: "phi3", // Default to a lightweight model
                    messages: newMessages,
                    stream: false,
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to connect to Ollama. Make sure it is running.");
            }

            const data = await response.json();
            setMessages((prev) => [...prev, { role: "assistant", content: data.message.content }]);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unknown error");
            // Add a system message to guide the user
            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: "⚠️ Error: Could not connect to local AI. Please ensure Ollama is running and CORS is configured (OLLAMA_ORIGINS=\"*\")."
                }
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    return { messages, sendMessage, isLoading, error };
};
