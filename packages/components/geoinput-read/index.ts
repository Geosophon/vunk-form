import { App } from 'vue'
import VkfGeoinputRead from './src/index.vue'
export * as __VkfGeoinputRead from './src/types'
export * as _VkfGeoinputReadCtx from './src/ctx'

VkfGeoinputRead.install = (app: App): void => {
  app.component(VkfGeoinputRead.name, VkfGeoinputRead)
}
export {
  VkfGeoinputRead,
}
export default VkfGeoinputRead
