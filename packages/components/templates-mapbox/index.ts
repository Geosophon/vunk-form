import { App } from 'vue'
import VkfTemplatesMapbox from './src/index.vue'
export * as __VkfTemplatesMapbox from './src/types'

VkfTemplatesMapbox.install = (app: App): void => {
  app.component(VkfTemplatesMapbox.name, VkfTemplatesMapbox)
}
export {
  VkfTemplatesMapbox,
}
export default VkfTemplatesMapbox
