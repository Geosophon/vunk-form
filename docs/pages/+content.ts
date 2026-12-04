import type { ContentConfig } from 'vike-vue-content/shared/types'
import highlight from 'vike-vue-content/comark/highlight'

export default {
  plugins: [highlight()],
  components: {},
} satisfies ContentConfig
