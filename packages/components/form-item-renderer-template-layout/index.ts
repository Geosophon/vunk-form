import { App } from 'vue'
import VkfFormItemRendererTemplateLayout from './src/index.vue'
export * as __VkfFormItemRendererTemplateLayout from './src/types'

VkfFormItemRendererTemplateLayout.install = (app: App): void => {
  app.component(VkfFormItemRendererTemplateLayout.name, VkfFormItemRendererTemplateLayout)
}
export {
  VkfFormItemRendererTemplateLayout,
}
export default VkfFormItemRendererTemplateLayout
