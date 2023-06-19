import { App } from 'vue'
import VkfGeoinputUpdate from './src/index.vue'
export * as __VkfGeoinputUpdate from './src/types'
export * as _VkfGeoinputUpdateCtx from './src/ctx'

VkfGeoinputUpdate.install = (app: App): void => {
  app.component(VkfGeoinputUpdate.name, VkfGeoinputUpdate)
}
export {
  VkfGeoinputUpdate,
}
export default VkfGeoinputUpdate
