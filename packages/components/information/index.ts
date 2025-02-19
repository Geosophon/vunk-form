import { App } from 'vue'
import VkfInformation from './src/index.vue'
export * as __VkfInformation from './src/types'

VkfInformation.install = (app: App): void => {
  app.component(VkfInformation.name || 'VkfInformation', VkfInformation)
}
export {
  VkfInformation,
}
export default VkfInformation
