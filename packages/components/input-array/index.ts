import { App } from 'vue'
import VkfInputArray from './src/index.vue'
import VkfInputArrayFormTemplate from './src/form-template.vue'
export * as __VkfInputArray from './src/types'

VkfInputArray.install = (app: App): void => {
  app.component(VkfInputArray.name || 'VkfInputArray', VkfInputArray)
}
export {
  VkfInputArray,
  VkfInputArrayFormTemplate,
}
export default VkfInputArray
