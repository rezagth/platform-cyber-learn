import { render, screen } from '@testing-library/react'
import { RoleGate } from '@/components/auth/role-gate'
import { UserRole } from '@/types/role'
import { describe, it, expect, vi } from 'vitest'

// Mock useCurrentRole
vi.mock('@/hooks/use-current-role', () => ({
    useCurrentRole: vi.fn(),
}))

import { useCurrentRole } from '@/hooks/use-current-role'

describe('RoleGate Component', () => {
    it('renders children when user has allowed role', () => {
        ; (useCurrentRole as any).mockReturnValue(UserRole.ADMIN)

        render(
            <RoleGate allowedRole={UserRole.ADMIN}>
                <div>Protected Content</div>
            </RoleGate>
        )

        expect(screen.getByText('Protected Content')).toBeInTheDocument()
    })

    it('renders error message when user does not have allowed role', () => {
        ; (useCurrentRole as any).mockReturnValue(UserRole.USER)

        render(
            <RoleGate allowedRole={UserRole.ADMIN}>
                <div>Protected Content</div>
            </RoleGate>
        )

        expect(screen.queryByText('Protected Content')).not.toBeInTheDocument()
        expect(screen.getByText('You do not have permission to view this content!')).toBeInTheDocument()
    })
})
