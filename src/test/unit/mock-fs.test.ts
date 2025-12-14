import { describe, it, expect } from 'vitest'
import { initialFileSystem } from '@/lib/terminal/mock-fs'

describe('Mock File System', () => {
    it('should have a home directory', () => {
        expect(initialFileSystem).toHaveProperty('home')
        expect(initialFileSystem.home.type).toBe('directory')
    })

    it('should have a user directory inside home', () => {
        const home = initialFileSystem.home
        expect(home.children).toHaveProperty('user')
        expect(home.children?.user.type).toBe('directory')
    })

    it('should contain the welcome file', () => {
        const userDir = initialFileSystem.home.children?.user
        expect(userDir?.children).toHaveProperty('welcome.txt')
        expect(userDir?.children?.['welcome.txt'].content).toContain('Welcome')
    })
})
