import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: { maxWorkers: 1, setupFiles: ['./setup.js'], coverage: { provider: 'v8', include: ['src/**'], reporter: ['text-summary'] } },
})
