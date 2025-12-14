import { render, screen } from '@testing-library/react'
import { TerminalComponent } from '@/components/terminal/terminal-component'
import { describe, it, expect, vi } from 'vitest'

// Mock xterm.js
vi.mock('@xterm/xterm', () => {
    return {
        Terminal: class {
            open() { }
            loadAddon() { }
            writeln() { }
            write() { }
            onData() { }
            dispose() { }
        }
    }
})

// Mock xterm addon
vi.mock('@xterm/addon-fit', () => {
    return {
        FitAddon: class {
            fit() { }
        }
    }
})

describe('Terminal Component', () => {
    it('renders without crashing', () => {
        const { container } = render(<TerminalComponent />)
        expect(container.firstChild).toHaveClass('w-full h-[500px]')
    })
})
