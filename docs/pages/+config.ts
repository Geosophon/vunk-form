import type { Config } from 'vike/types'
import vikeVue from 'vike-vue/config'
import vikeVueContent from 'vike-vue-content/config'

export default {
  title: '@vunk/form',
  description: 'Vue 3 动态表单渲染引擎 —— 文档与示例',
  prerender: {
    parallel: 8,
  },
  hooksTimeout: false,
  extends: [vikeVue, vikeVueContent],
} satisfies Config
