import { describe, it, expect, vi } from 'vitest'
import { currentRole } from '@/lib/current-role'
import { UserRole } from '@/types/role'

// Mock auth module completely
vi.mock('@/lib/auth', () => ({
    auth: vi.fn(),
}))

import { auth } from '@/lib/auth'

describe('Current Role Utility', () => {
    it('should return the user role when authenticated', async () => {
        ; (auth as any).mockResolvedValue({
            user: { role: UserRole.ADMIN },
        })

        const role = await currentRole()
        expect(role).toBe(UserRole.ADMIN)
    })

    it('should return undefined when not authenticated', async () => {
        ; (auth as any).mockResolvedValue(null)

        const role = await currentRole()
        expect(role).toBeUndefined()
    })
})
