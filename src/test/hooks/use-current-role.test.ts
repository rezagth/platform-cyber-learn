import { renderHook } from '@testing-library/react'
import { useCurrentRole } from '@/hooks/use-current-role'
import { UserRole } from '@/types/role'
import { describe, it, expect, vi } from 'vitest'

// Mock useSession
vi.mock('next-auth/react', () => ({
    useSession: vi.fn(),
}))

import { useSession } from 'next-auth/react'

describe('useCurrentRole Hook', () => {
    it('should return the user role when authenticated', () => {
        ; (useSession as any).mockReturnValue({
            data: { user: { role: UserRole.INSTRUCTOR } },
            status: 'authenticated',
        })

        const { result } = renderHook(() => useCurrentRole())
        expect(result.current).toBe(UserRole.INSTRUCTOR)
    })

    it('should return undefined when not authenticated', () => {
        ; (useSession as any).mockReturnValue({
            data: null,
            status: 'unauthenticated',
        })

        const { result } = renderHook(() => useCurrentRole())
        expect(result.current).toBeUndefined()
    })
})
