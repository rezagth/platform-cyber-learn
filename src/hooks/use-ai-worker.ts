import { useEffect, useRef, useState } from "react";

export type Message = {
    role: "user" | "assistant";
    content: string;
};

export const useAiWorker = () => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [progress, setProgress] = useState<number | null>(null);
    const workerRef = useRef<Worker | null>(null);

    useEffect(() => {
        // Initialize worker
        workerRef.current = new Worker(new URL("../lib/ai/worker.ts", import.meta.url));

        workerRef.current.onmessage = (event) => {
            const { status, output, error, progress: loadProgress } = event.data;

            if (status === "progress") {
                setProgress(loadProgress);
            } else if (status === "complete") {
                setMessages((prev) => [...prev, { role: "assistant", content: output }]);
                setIsLoading(false);
            } else if (status === "error") {
                setMessages((prev) => [
                    ...prev,
                    { role: "assistant", content: `⚠️ Error: ${error}` },
                ]);
                setIsLoading(false);
            }
        };

        return () => {
            workerRef.current?.terminate();
        };
    }, []);

    const sendMessage = (content: string) => {
        if (!workerRef.current) return;

        setIsLoading(true);
        setMessages((prev) => [...prev, { role: "user", content }]);

        // Construct prompt for instruction-tuned model
        const prompt = `Question: ${content}\nAnswer:`;

        workerRef.current.postMessage({ text: prompt });
    };

    return { messages, sendMessage, isLoading, progress };
};
