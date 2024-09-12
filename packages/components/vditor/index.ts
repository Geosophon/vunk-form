import { App } from 'vue'
import VkfVditor from './src/index.vue'
export * as __VkfVditor from './src/types'

VkfVditor.install = (app: App): void => {
  app.component(VkfVditor.name || 'VkfVditor', VkfVditor)
}
export {
  VkfVditor,
}
export default VkfVditor
