import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/components/index.js'),
      name: 'ReactAvatarEditor',
      fileName: (format) => `index.${format}.js`
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'file-saver'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'file-saver': 'FileSaver'
        }
      }
    }
  }
})