import { App } from 'vue'
import VkfInputArray from './src/index.vue'
export * as __VkfInputArray from './src/types'

VkfInputArray.install = (app: App): void => {
  app.component(VkfInputArray.name || 'VkfInputArray', VkfInputArray)
}
export {
  VkfInputArray,
}
export default VkfInputArray
