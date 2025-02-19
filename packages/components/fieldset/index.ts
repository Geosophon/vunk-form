import { App } from 'vue'
import VkfFieldset from './src/index.vue'
export * as __VkfFieldset from './src/types'

VkfFieldset.install = (app: App): void => {
  app.component(VkfFieldset.name || 'VkfFieldset', VkfFieldset)
}
export {
  VkfFieldset,
}
export default VkfFieldset
