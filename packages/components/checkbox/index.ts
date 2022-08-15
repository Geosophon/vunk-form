import { App } from 'vue'
import VkfCheckbox from './src/index.vue'
export * as __VkfCheckbox from './src/types'

VkfCheckbox.install = (app: App): void => {
  app.component(VkfCheckbox.name, VkfCheckbox)
}
export {
  VkfCheckbox,
}
export default VkfCheckbox
