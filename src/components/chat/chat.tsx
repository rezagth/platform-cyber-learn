"use client";

import { useState, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { Send, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Message = {
    id: string;
    content: string;
    createdAt: string;
    user: {
        name: string | null;
        image: string | null;
        email: string | null;
    };
};

export const Chat = () => {
    const { data: session } = useSession();
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const fetchMessages = async () => {
        try {
            const res = await fetch("/api/messages");
            if (res.ok) {
                const data = await res.json();
                setMessages(data);
            }
        } catch (error) {
            console.error("Failed to fetch messages", error);
        }
    };

    useEffect(() => {
        fetchMessages();
        const interval = setInterval(fetchMessages, 3000); // Poll every 3 seconds
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [messages]);

    const sendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || !session) return;

        setIsLoading(true);
        try {
            await fetch("/api/messages", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ content: input }),
            });
            setInput("");
            fetchMessages(); // Immediate update
        } catch (error) {
            console.error("Failed to send message", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card className="w-full h-[600px] flex flex-col border-zinc-800 bg-zinc-950">
            <CardHeader className="border-b border-zinc-800">
                <CardTitle className="flex items-center gap-2 text-blue-500">
                    <User className="w-6 h-6" />
                    Global Chat (Live)
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-4 overflow-hidden">
                <ScrollArea className="flex-1 pr-4">
                    <div className="space-y-4">
                        {messages.map((msg) => {
                            const isMe = session?.user?.email === msg.user.email;
                            return (
                                <div
                                    key={msg.id}
                                    className={`flex gap-3 ${isMe ? "justify-end" : "justify-start"}`}
                                >
                                    {!isMe && (
                                        <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-400 border border-zinc-700">
                                            {msg.user.name?.[0] || "?"}
                                        </div>
                                    )}
                                    <div className="flex flex-col max-w-[80%]">
                                        {!isMe && (
                                            <span className="text-xs text-zinc-500 ml-1 mb-1">
                                                {msg.user.name || "Anonymous"}
                                            </span>
                                        )}
                                        <div
                                            className={`rounded-lg p-3 text-sm ${isMe
                                                    ? "bg-blue-600 text-white"
                                                    : "bg-zinc-900 border border-zinc-800 text-zinc-300"
                                                }`}
                                        >
                                            {msg.content}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                        <div ref={scrollRef} />
                    </div>
                </ScrollArea>
                <form onSubmit={sendMessage} className="mt-4 flex gap-2">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type a message..."
                        className="bg-zinc-900 border-zinc-800 focus-visible:ring-blue-500"
                        disabled={!session}
                    />
                    <Button
                        type="submit"
                        disabled={isLoading || !session}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                        <Send className="w-4 h-4" />
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
};
