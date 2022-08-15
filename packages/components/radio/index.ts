import { App } from 'vue'
import VkfRadio from './src/index.vue'
export * as __VkfRadio from './src/types'

VkfRadio.install = (app: App): void => {
  app.component(VkfRadio.name, VkfRadio)
}
export {
  VkfRadio,
}
export default VkfRadio
