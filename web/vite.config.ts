import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
  build: {
    cssCodeSplit: true,
    sourcemap: false,
    chunkSizeWarningLimit: 600,
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('recharts')) return 'vendor-recharts'
          if (id.includes('motion')) return 'vendor-motion'
          if (id.includes('react-icons') || id.includes('@heroicons')) return 'vendor-icons'
          if (id.includes('react-router')) return 'vendor-router'
          if (id.includes('react-dom') || id.includes('react/')) return 'vendor-react'
          if (id.includes('zod') || id.includes('zustand') || id.includes('react-hook-form') || id.includes('@hookform') || id.includes('axios') || id.includes('@tanstack')) return 'vendor-forms'
          return 'vendor'
        },
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },
    },
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'motion', 'recharts'],
  },
})
