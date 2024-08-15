import { App } from 'vue'
import VkfDatePickerRange from './src/index.vue'
export * as __VkfDatePickerRange from './src/types'

VkfDatePickerRange.install = (app: App): void => {
  app.component(VkfDatePickerRange.name || 'VkfDatePickerRange', VkfDatePickerRange)
}
export {
  VkfDatePickerRange,
}
export default VkfDatePickerRange
