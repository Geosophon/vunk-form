
import { App } from 'vue'
import VkfInput from './src/index.vue'
export * as __VkfInput from './src/types'
export * as _VkfInputCtx from './src/ctx'

VkfInput.install = (app: App): void => {
  app.component(VkfInput.name, VkfInput)
}

export {
  VkfInput,
}

export default VkfInput
