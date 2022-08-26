import { App } from 'vue'
import VkfButton from './src/index.vue'
export * as __VkfButton from './src/types'

VkfButton.install = (app: App): void => {
  app.component(VkfButton.name, VkfButton)
}
export {
  VkfButton,
}
export default VkfButton
