"use client";

import { useEffect, useRef, useState } from "react";
import { Terminal } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import "@xterm/xterm/css/xterm.css";
import { initialFileSystem, FileSystemNode } from "@/lib/terminal/mock-fs";

export const TerminalComponent = () => {
    const terminalRef = useRef<HTMLDivElement>(null);
    const xtermRef = useRef<Terminal | null>(null);
    const [currentPath, setCurrentPath] = useState<string[]>(["home", "user"]);
    const [fileSystem, setFileSystem] = useState(initialFileSystem);

    useEffect(() => {
        if (!terminalRef.current) return;

        const term = new Terminal({
            cursorBlink: true,
            theme: {
                background: "#09090b", // zinc-950
                foreground: "#00ff00", // Matrix green
            },
            fontFamily: '"Menlo", "Monaco", "Consolas", "Courier New", monospace',
            fontSize: 14,
        });

        const fitAddon = new FitAddon();
        term.loadAddon(fitAddon);

        term.open(terminalRef.current);
        fitAddon.fit();

        xtermRef.current = term;

        term.writeln("\x1b[1;32mWelcome to Cyber Terminal v1.0\x1b[0m");
        term.writeln("Type 'help' for a list of commands.");
        prompt(term);

        let commandBuffer = "";

        term.onData((data) => {
            const code = data.charCodeAt(0);

            if (code === 13) {
                // Enter
                term.write("\r\n");
                executeCommand(term, commandBuffer.trim());
                commandBuffer = "";
            } else if (code === 127) {
                // Backspace
                if (commandBuffer.length > 0) {
                    term.write("\b \b");
                    commandBuffer = commandBuffer.slice(0, -1);
                }
            } else {
                term.write(data);
                commandBuffer += data;
            }
        });

        const handleResize = () => fitAddon.fit();
        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            term.dispose();
        };
    }, []);

    const prompt = (term: Terminal) => {
        const pathString = "/" + currentPath.join("/");
        term.write(`\r\n\x1b[1;34muser@cyber\x1b[0m:\x1b[1;36m${pathString}\x1b[0m$ `);
    };

    const executeCommand = (term: Terminal, command: string) => {
        const parts = command.split(" ");
        const cmd = parts[0];
        const args = parts.slice(1);

        switch (cmd) {
            case "help":
                term.writeln("Available commands:");
                term.writeln("  ls    - List directory contents");
                term.writeln("  cd    - Change directory");
                term.writeln("  cat   - View file content");
                term.writeln("  pwd   - Print working directory");
                term.writeln("  clear - Clear the terminal");
                break;
            case "ls":
                listDir(term);
                break;
            case "pwd":
                term.writeln("/" + currentPath.join("/"));
                break;
            case "clear":
                term.clear();
                break;
            case "cat":
                if (args.length === 0) {
                    term.writeln("Usage: cat <filename>");
                } else {
                    readFile(term, args[0]);
                }
                break;
            case "cd":
                if (args.length === 0) {
                    term.writeln("Usage: cd <directory>");
                } else {
                    changeDir(term, args[0]);
                }
                break;
            case "":
                break;
            default:
                term.writeln(`Command not found: ${cmd}`);
        }

        prompt(term);
    };

    const getCurrentNode = (): FileSystemNode | undefined => {
        let current: any = fileSystem;
        for (const part of currentPath) {
            if (current[part] && current[part].children) {
                current = current[part].children;
            } else if (current.children && current.children[part]) {
                current = current.children[part];
            } else {
                return undefined;
            }
        }
        return current as FileSystemNode; // This logic is simplified for the mock
    };

    // Helper to traverse the FS properly
    const resolvePath = (path: string[]): any => {
        let current: any = fileSystem;
        for (const part of path) {
            if (current[part]) {
                current = current[part];
            } else if (current.children && current.children[part]) {
                current = current.children[part];
            } else {
                return null;
            }
        }
        return current;
    }

    const listDir = (term: Terminal) => {
        const node = resolvePath(currentPath);
        if (node && node.children) {
            const items = Object.keys(node.children).map(name => {
                const child = node.children![name];
                if (child.type === 'directory') return `\x1b[1;34m${name}/\x1b[0m`;
                return name;
            });
            term.writeln(items.join("  "));
        } else {
            term.writeln("Error: Cannot list directory");
        }
    };

    const readFile = (term: Terminal, filename: string) => {
        const node = resolvePath(currentPath);
        if (node && node.children && node.children[filename]) {
            const file = node.children[filename];
            if (file.type === 'file') {
                term.writeln(file.content || "");
            } else {
                term.writeln(`Error: ${filename} is a directory`);
            }
        } else {
            term.writeln(`Error: File not found: ${filename}`);
        }
    };

    const changeDir = (term: Terminal, target: string) => {
        if (target === "..") {
            if (currentPath.length > 0) {
                setCurrentPath(prev => prev.slice(0, -1));
            }
            return;
        }

        const node = resolvePath(currentPath);
        if (node && node.children && node.children[target]) {
            if (node.children[target].type === 'directory') {
                setCurrentPath(prev => [...prev, target]);
            } else {
                term.writeln(`Error: ${target} is not a directory`);
            }
        } else {
            term.writeln(`Error: Directory not found: ${target}`);
        }
    };

    return (
        <div className="w-full h-[500px] bg-black rounded-lg overflow-hidden border border-zinc-800 p-2">
            <div ref={terminalRef} className="w-full h-full" />
        </div>
    );
};
