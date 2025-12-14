import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock Next.js router
vi.mock('next/navigation', () => ({
    useRouter: () => ({
        push: vi.fn(),
        replace: vi.fn(),
        prefetch: vi.fn(),
        refresh: vi.fn(),
    }),
    useSearchParams: () => ({
        get: vi.fn(),
    }),
}))

// Mock NextAuth
vi.mock('next-auth/react', () => ({
    useSession: () => ({
        data: { user: { name: 'Test User', email: 'test@example.com' } },
        status: 'authenticated',
    }),
    SessionProvider: ({ children }: { children: React.ReactNode }) => children,
}))

// Mock ResizeObserver for xterm.js
global.ResizeObserver = class ResizeObserver {
    observe() { }
    unobserve() { }
    disconnect() { }
}

// Mock next/server
vi.mock('next/server', () => ({
    NextResponse: {
        json: vi.fn(),
    },
}))
