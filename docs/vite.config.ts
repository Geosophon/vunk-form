import path from 'node:path'

import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { fileViewerRenderers } from '@file-viewer/vite-plugin'
import vike from 'vike/plugin'
import unocss from 'unocss/vite'
import { type UserConfig, defineConfig, loadEnv } from 'vite'

const appRoot = path.resolve(import.meta.dirname, './')
const srcRoot = path.resolve(appRoot, './src')

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  const base = `${env.VITE_BASE_URL}/`

  const config: UserConfig = {
    base,

    resolve: {
      alias: [
        { find: '#s', replacement: srcRoot },
        { find: '#', replacement: appRoot },
      ],
    },

    server: {
      port: 9995,
    },

    ssr: {
      noExternal: [
        '@vuesri-core/**',
        '@arcgis/core/**',
        'esri/**',
        '@vunk/gsap/**',
      ],
    },

    build: {
      target: ['esnext'],
    },

    plugins: [
      vike({
        prerender: true,
      }),

      fileViewerRenderers({
        copyAssets: true,
        chunkStrategy: 'none',
      }),

      vue({}),
      vueJsx({}),

      unocss(),
    ],

    optimizeDeps: {
      esbuildOptions: {
        target: 'esnext',
        define: {
          global: 'globalThis',
        },
        supported: {
          bigint: true,
        },
      },
    },
  }

  return config
})
