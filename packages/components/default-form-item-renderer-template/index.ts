import { App } from 'vue'
import VkfDefaultFormItemRendererTemplate from './src/index.vue'
export * as __VkfDefaultFormItemRendererTemplate from './src/types'

VkfDefaultFormItemRendererTemplate.install = (app: App): void => {
  app.component(VkfDefaultFormItemRendererTemplate.name, VkfDefaultFormItemRendererTemplate)
}
export {
  VkfDefaultFormItemRendererTemplate,
}
export default VkfDefaultFormItemRendererTemplate
