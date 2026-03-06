import { App } from 'vue'
import VkfTimePicker from './src/index.vue'
export * as __VkfTimePicker from './src/types'
export * as _VkfTimePickerCtx from './src/ctx'

VkfTimePicker.install = (app: App): void => {
  app.component(
    VkfTimePicker.name 
    || 'VkfTimePicker', 
    VkfTimePicker,
  )
}
export {
  VkfTimePicker,
}
export default VkfTimePicker
