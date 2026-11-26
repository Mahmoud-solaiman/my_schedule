import path from 'path'
import { defineConfig } from 'vite'


const mixinPath = path.resolve(import.meta.dirname, 'src/utils/_mixins.scss').replace(/\\/g, '/')

export default defineConfig({
  plugins: [],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "${mixinPath}" as *;\n`,
      }
    }
  }
});