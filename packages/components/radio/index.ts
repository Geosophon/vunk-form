import { App } from 'vue'
import VkfRadio from './src/wraper.vue'
export * as __VkfRadio from './src/types'

VkfRadio.install = (app: App): void => {
  app.component(VkfRadio.name || 'VkfRadio', VkfRadio)
}
export {
  VkfRadio,
}
export default VkfRadio
