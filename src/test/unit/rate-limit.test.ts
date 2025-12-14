import { describe, it, expect, vi, beforeEach } from 'vitest'
import { rateLimit } from '@/lib/rate-limit'

// Mock Upstash Ratelimit
vi.mock('@upstash/ratelimit', () => {
    return {
        Ratelimit: class {
            static slidingWindow() { return {} }
            limit = vi.fn().mockResolvedValue({ success: true, limit: 10, remaining: 9, reset: 0 })
            constructor() { }
        }
    }
})

// Mock Upstash Redis
vi.mock('@upstash/redis', () => {
    return {
        Redis: {
            fromEnv: () => ({})
        }
    }
})

describe('Rate Limit Utility', () => {
    it('should be defined', () => {
        expect(rateLimit).toBeDefined()
    })

    it('should allow requests when under limit', async () => {
        const result = await rateLimit.limit('test-identifier')
        expect(result.success).toBe(true)
    })
})
