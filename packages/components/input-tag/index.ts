import { App } from 'vue'
import VkfInputTag from './src/index.vue'
export * as __VkfInputTag from './src/types'
export * as _VkfInputTagCtx from './src/ctx'

VkfInputTag.install = (app: App): void => {
  app.component(VkfInputTag.name || 'VkfInputTag', VkfInputTag)
}

export {
  VkfInputTag,
}

export default VkfInputTag
