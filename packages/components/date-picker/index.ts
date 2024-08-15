import { App } from 'vue'
import VkfDatePicker from './src/index.vue'
export * as __VkfDatePicker from './src/types'
export * as _VkfDatePickerCtx from './src/ctx'

VkfDatePicker.install = (app: App): void => {
  app.component(
    VkfDatePicker.name 
    || 'VkfDatePicker', 
    VkfDatePicker,
  )
}
export {
  VkfDatePicker,
}
export default VkfDatePicker
