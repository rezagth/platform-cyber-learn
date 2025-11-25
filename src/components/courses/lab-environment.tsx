"use client"

import { useState, useEffect, useRef } from "react"
import { Terminal, Play, RefreshCw, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"

interface LabEnvironmentProps {
  initialCommand?: string
  validationRegex?: string
  onComplete?: () => void
}

export function LabEnvironment({ initialCommand = "", validationRegex, onComplete }: LabEnvironmentProps) {
  const [history, setHistory] = useState<Array<{ type: 'input' | 'output', content: string }>>([
    { type: 'output', content: 'Welcome to the CyberPlatform Lab Environment v1.0' },
    { type: 'output', content: 'Type "help" for available commands.' }
  ])
  const [input, setInput] = useState(initialCommand)
  const [isRunning, setIsRunning] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [history])

  const handleCommand = async (cmd: string) => {
    setHistory(prev => [...prev, { type: 'input', content: cmd }])
    setIsRunning(true)

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500))

    let output = ""
    switch (cmd.trim().toLowerCase()) {
      case 'help':
        output = 'Available commands: help, clear, ls, whoami, scan'
        break
      case 'clear':
        setHistory([])
        setIsRunning(false)
        return
      case 'ls':
        output = 'flag.txt  config.json  server.py'
        break
      case 'whoami':
        output = 'root'
        break
      case 'scan':
        output = 'Scanning target...\nOpen ports: 80, 443, 22'
        break
      default:
        if (validationRegex && new RegExp(validationRegex).test(cmd)) {
          output = 'Correct! Flag found: CTF{congrats_you_did_it}'
          if (onComplete) onComplete()
        } else {
          output = `Command not found: ${cmd}`
        }
    }

    setHistory(prev => [...prev, { type: 'output', content: output }])
    setIsRunning(false)
    setInput("")
  }

  return (
    <div className="flex flex-col h-[500px] bg-black rounded-lg border border-gray-800 font-mono text-sm overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800">
        <div className="flex items-center gap-2 text-gray-400">
          <Terminal className="h-4 w-4" />
          <span>Terminal</span>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-6 w-6 p-0 text-gray-400 hover:text-white"
            onClick={() => setHistory([])}
          >
            <RefreshCw className="h-3 w-3" />
          </Button>
        </div>
      </div>

      {/* Terminal Output */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-2">
          {history.map((entry, i) => (
            <div key={i} className={`${entry.type === 'input' ? 'text-green-400' : 'text-gray-300'}`}>
              {entry.type === 'input' && <span className="mr-2">$</span>}
              <span className="whitespace-pre-wrap">{entry.content}</span>
            </div>
          ))}
          {isRunning && (
            <div className="text-gray-500 animate-pulse">Processing...</div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-2 bg-gray-900 border-t border-gray-800">
        <form 
          onSubmit={(e) => {
            e.preventDefault()
            if (input.trim()) handleCommand(input)
          }}
          className="flex items-center gap-2"
        >
          <span className="text-green-400 font-bold">$</span>
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent border-none text-white focus-visible:ring-0 h-8 p-0"
            placeholder="Type command..."
            autoFocus
          />
          <Button type="submit" size="sm" disabled={isRunning || !input.trim()}>
            <Play className="h-3 w-3 mr-1" /> Run
          </Button>
        </form>
      </div>
    </div>
  )
}
