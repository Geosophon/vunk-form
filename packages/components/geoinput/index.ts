import { App } from 'vue'
import VkfGeoinput from './src/index.vue'
export * as __VkfGeoinput from './src/types'

VkfGeoinput.install = (app: App): void => {
  app.component(VkfGeoinput.name, VkfGeoinput)
}
export {
  VkfGeoinput,
}
export default VkfGeoinput
