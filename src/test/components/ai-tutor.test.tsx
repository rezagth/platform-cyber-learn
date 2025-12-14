import { render, screen, fireEvent } from '@testing-library/react'
import { AiTutor } from '@/components/ai/ai-tutor'
import { describe, it, expect, vi } from 'vitest'

// Mock useAiWorker
vi.mock('@/hooks/use-ai-worker', () => ({
    useAiWorker: () => ({
        messages: [
            { role: 'assistant', content: 'Hello! I am your private AI tutor.' }
        ],
        sendMessage: vi.fn(),
        isLoading: false,
        progress: null,
    }),
}))

describe('AiTutor Component', () => {
    it('renders the AI interface', () => {
        render(<AiTutor />)
        expect(screen.getByText('Cyber Tutor (Browser AI)')).toBeInTheDocument()
        expect(screen.getByText('Hello! I am your private AI tutor.')).toBeInTheDocument()
    })

    it('allows typing a message', () => {
        render(<AiTutor />)
        const input = screen.getByPlaceholderText('Ask about XSS, SQLi, or Linux commands...')
        fireEvent.change(input, { target: { value: 'What is XSS?' } })
        expect(input).toHaveValue('What is XSS?')
    })
})
