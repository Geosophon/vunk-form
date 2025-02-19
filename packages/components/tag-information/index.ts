import { App } from 'vue'
import VkfTagInformation from './src/index.vue'
export * as __VkfTagInformation from './src/types'

VkfTagInformation.install = (app: App): void => {
  app.component(VkfTagInformation.name || 'VkfTagInformation', VkfTagInformation)
}
export {
  VkfTagInformation,
}
export default VkfTagInformation
