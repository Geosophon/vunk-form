import { App } from 'vue'
import VkfInputNumber from './src/index.vue'
export * as __VkfInputNumber from './src/types'

VkfInputNumber.install = (app: App): void => {
  app.component(VkfInputNumber.name, VkfInputNumber)
}
export {
  VkfInputNumber,
}
export default VkfInputNumber
