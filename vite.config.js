import { defineConfig, transformWithOxc } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Custom plugin: allow JSX syntax in .js files (Vite 8 + Oxc)
const transformJsxInJs = () => ({
  name: 'transform-jsx-in-js',
  enforce: 'pre',
  async transform(code, id) {
    if (!id.match(/src\/.*\.js$/)) return null
    return await transformWithOxc(code, id, { lang: 'jsx' })
  },
})

export default defineConfig({
  plugins: [
    transformJsxInJs(),
    react(),
    tailwindcss(),
  ],
})
