import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { Chat } from '@/components/chat/chat'
import { vi, describe, it, expect, beforeEach } from 'vitest'

// Mock fetch
global.fetch = vi.fn()

// Mock scrollIntoView
window.HTMLElement.prototype.scrollIntoView = vi.fn()

describe('Chat Component', () => {
    beforeEach(() => {
        vi.clearAllMocks()
            ; (global.fetch as any).mockResolvedValue({
                ok: true,
                json: async () => [],
            })
    })

    it('fetches messages on mount', async () => {
        const mockMessages = [
            {
                id: '1',
                content: 'Hello World',
                createdAt: new Date().toISOString(),
                user: { name: 'Test User', email: 'test@example.com', image: null },
            },
        ]

            ; (global.fetch as any).mockResolvedValueOnce({
                ok: true,
                json: async () => mockMessages,
            })

        render(<Chat />)

        await waitFor(() => {
            expect(screen.getByText('Hello World')).toBeInTheDocument()
        })
    })

    it('sends a message', async () => {
        render(<Chat />)

        const input = screen.getByPlaceholderText('Type a message...')
        const button = screen.getByRole('button')

        fireEvent.change(input, { target: { value: 'New Message' } })
        fireEvent.click(button)

        await waitFor(() => {
            expect(global.fetch).toHaveBeenCalledWith('/api/messages', expect.objectContaining({
                method: 'POST',
                body: JSON.stringify({ content: 'New Message' }),
            }))
        })
    })
})
