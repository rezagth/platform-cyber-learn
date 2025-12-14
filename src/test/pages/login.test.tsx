import { render, screen } from '@testing-library/react'
import LoginPage from '@/app/(auth)/login/page'
import { describe, it, expect, vi } from 'vitest'
import { NextIntlClientProvider } from 'next-intl'

// Mock useRouter
vi.mock('next/navigation', () => ({
    useRouter: () => ({
        push: vi.fn(),
        replace: vi.fn(),
        refresh: vi.fn(),
    }),
}))

describe('Login Page', () => {
    it('renders the login form', () => {
        render(
            <NextIntlClientProvider locale="en" messages={{}}>
                <LoginPage />
            </NextIntlClientProvider>
        )
        expect(screen.getByText('Connexion')).toBeInTheDocument()
        expect(screen.getByLabelText('Email')).toBeInTheDocument()
    })
})
