"use client";

import dynamic from "next/dynamic";

const TerminalComponent = dynamic(
    () => import("@/components/terminal/terminal-component").then((mod) => mod.TerminalComponent),
    { ssr: false }
);

export default function TerminalPage() {
    return (
        <div className="container mx-auto py-10">
            <h1 className="text-3xl font-bold mb-6">Cyber Terminal</h1>
            <TerminalComponent />
        </div>
    );
}
