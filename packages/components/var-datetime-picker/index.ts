import { App } from 'vue'
import VkfVarDatetimePicker from './src/index.vue'
export * as __VkfVarDatetimePicker from './src/types'

VkfVarDatetimePicker.install = (app: App): void => {
  app.component(VkfVarDatetimePicker.name, VkfVarDatetimePicker)
}
export {
  VkfVarDatetimePicker,
}
export default VkfVarDatetimePicker
