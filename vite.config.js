import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // base 设为 './'，打包后放到任何子目录都能正常打开（如 GitHub Pages 子路径）
  base: './',
  build: {
    // 构建产物输出到 docs 目录
    // GitHub Pages 可以直接用 main 分支的 /docs 文件夹部署，无需切换分支
    outDir: 'docs',
    emptyOutDir: true,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    open: true, // 启动开发服务器后自动打开浏览器
    // 忽略编辑器/工具产生的临时目录，避免文件监听报 EBUSY 导致服务崩溃
    watch: {
      ignored: ['**/.debug/**', '**/*.tmpdir/**', '**/*.tmp', '**/.testprofile/**'],
    },
  },
})
