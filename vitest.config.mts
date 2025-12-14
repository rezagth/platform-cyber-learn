import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    alias: {
      'next/server': path.resolve(__dirname, './src/test/mocks/next-server.ts'),
      '@/auth.config': path.resolve(__dirname, './src/auth.config.ts'),
      '@': path.resolve(__dirname, './src'),
    },
    exclude: ['tests/**', 'node_modules/**'],
  },
})
