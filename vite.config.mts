import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // 沿用 CRA 的产物目录，部署脚本（build.sh）无需修改
    outDir: 'build',
  },
  server: {
    // 沿用 CRA 的默认端口
    port: 3000,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/setupTests.ts'],
  },
})
