import { defineConfig, type UserConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { globSync } from 'fast-glob'
import path from 'node:path'
import { libExternal } from '@lib-env/build-constants'

export default defineConfig(async () => {
  const buildLibEntry = getBuildLibEntry()
  return {
    build: {
      outDir: 'dist',
      lib: {
        entry: buildLibEntry.reduce((entryObj, entry) => {
          const entryName = entry.includes('/') 
            ? entry.replace(/\/index\.(ts|tsx)$/, '') 
            : entry.replace(/\.(ts|tsx)$/, '')
          entryObj[entryName] = path.resolve(__dirname, entry)
          return entryObj
        }, {} as Record<string, string>),

        formats: ['es', 'cjs'],

        fileName (format, entryName) {
          const ext = format === 'es' ? 'mjs' : 'cjs'
          if (entryName === 'index') {
            return `index.${ext}`
          }
          return `${entryName}/index.${ext}`
        },
      },
      emptyOutDir: false,
      rollupOptions: {
        external: libExternal,
        output: {
          exports: 'named',
          chunkFileNames: (chunkInfo: any) => {
            return `[name].${chunkInfo.format === 'es' ? 'mjs' : 'cjs'}`
          },
        },
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern',
        },
        sass: {
          api: 'modern',
        },
      },
    },
    plugins: [
      vue(),
      vueJsx(),
    ],
  } as UserConfig 
})

function getBuildLibEntry () {
  return globSync('**/index.{ts,tsx}', {
    cwd: __dirname,
    onlyFiles: true,
    ignore: ['node_modules/**', 'dist/**'],
  })
}
