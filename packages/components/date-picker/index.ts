import { App } from 'vue'
import VkfDatePicker from './src/index.vue'
export * as __VkfDatePicker from './src/types'

VkfDatePicker.install = (app: App): void => {
  app.component(VkfDatePicker.name, VkfDatePicker)
}
export {
  VkfDatePicker,
}
export default VkfDatePicker
