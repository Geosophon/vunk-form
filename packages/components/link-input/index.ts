import { App } from 'vue'
import VkfLinkInput from './src/index.vue'
export * as __VkfLinkInput from './src/types'

VkfLinkInput.install = (app: App): void => {
  app.component(VkfLinkInput.name, VkfLinkInput)
}
export {
  VkfLinkInput,
}
export default VkfLinkInput
