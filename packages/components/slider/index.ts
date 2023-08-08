import { App } from 'vue'
import VkfSlider from './src/index.vue'
export * as __VkfSlider from './src/types'

VkfSlider.install = (app: App): void => {
  app.component(VkfSlider.name, VkfSlider)
}
export {
  VkfSlider,
}
export default VkfSlider
