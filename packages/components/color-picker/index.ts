import { App } from 'vue'
import VkfColorPicker from './src/index.vue'
export * as __VkfColorPicker from './src/types'

VkfColorPicker.install = (app: App): void => {
  app.component(VkfColorPicker.name, VkfColorPicker)
}
export {
  VkfColorPicker,
}
export default VkfColorPicker
