import { App } from 'vue'
import VkfFormItemRendererTemplate from './src/index.vue'
export * as __VkfFormItemRendererTemplate from './src/types'

VkfFormItemRendererTemplate.install = (app: App): void => {
  app.component(VkfFormItemRendererTemplate.name, VkfFormItemRendererTemplate)
}
export {
  VkfFormItemRendererTemplate,
}
export default VkfFormItemRendererTemplate
