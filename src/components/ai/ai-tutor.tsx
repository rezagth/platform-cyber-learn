"use client";

import { useAiWorker } from "@/hooks/use-ai-worker";
import { useState } from "react";
import { Send, Bot, User, Loader2, Download } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export const AiTutor = () => {
    const { messages, sendMessage, isLoading, progress } = useAiWorker();
    const [input, setInput] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;
        sendMessage(input);
        setInput("");
    };

    return (
        <Card className="w-full h-[600px] flex flex-col border-zinc-800 bg-zinc-950">
            <CardHeader className="border-b border-zinc-800">
                <CardTitle className="flex items-center gap-2 text-green-500">
                    <Bot className="w-6 h-6" />
                    Cyber Tutor (Browser AI)
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-4 overflow-hidden">
                <ScrollArea className="flex-1 pr-4">
                    <div className="space-y-4">
                        {messages.length === 0 && (
                            <div className="text-center text-zinc-500 mt-20">
                                <Bot className="w-12 h-12 mx-auto mb-4 opacity-50" />
                                <p>Hello! I am your private AI tutor.</p>
                                <p className="text-sm">Ask me anything about cybersecurity.</p>
                                <p className="text-xs mt-4 text-zinc-600">
                                    Powered by Transformers.js (Running locally in your browser)
                                </p>
                            </div>
                        )}
                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"
                                    }`}
                            >
                                {msg.role === "assistant" && (
                                    <div className="w-8 h-8 rounded-full bg-green-900/30 flex items-center justify-center border border-green-900">
                                        <Bot className="w-4 h-4 text-green-500" />
                                    </div>
                                )}
                                <div
                                    className={`max-w-[80%] rounded-lg p-3 text-sm ${msg.role === "user"
                                            ? "bg-blue-600 text-white"
                                            : "bg-zinc-900 border border-zinc-800 text-zinc-300"
                                        }`}
                                >
                                    {msg.content}
                                </div>
                                {msg.role === "user" && (
                                    <div className="w-8 h-8 rounded-full bg-blue-900/30 flex items-center justify-center border border-blue-900">
                                        <User className="w-4 h-4 text-blue-500" />
                                    </div>
                                )}
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex gap-3 justify-start">
                                <div className="w-8 h-8 rounded-full bg-green-900/30 flex items-center justify-center border border-green-900">
                                    <Bot className="w-4 h-4 text-green-500" />
                                </div>
                                <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3">
                                    {progress !== null && progress < 100 ? (
                                        <div className="flex flex-col gap-2 w-48">
                                            <div className="flex items-center gap-2 text-xs text-zinc-400">
                                                <Download className="w-3 h-3" />
                                                Loading Model ({Math.round(progress)}%)
                                            </div>
                                            <Progress value={progress} className="h-1" />
                                        </div>
                                    ) : (
                                        <Loader2 className="w-4 h-4 animate-spin text-green-500" />
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </ScrollArea>
                <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask about XSS, SQLi, or Linux commands..."
                        className="bg-zinc-900 border-zinc-800 focus-visible:ring-green-500"
                    />
                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="bg-green-600 hover:bg-green-700 text-white"
                    >
                        <Send className="w-4 h-4" />
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
};
