import { App } from 'vue'
import VkfFormItemRendererTemplateDefault from './src/index.vue'
export * as __VkfFormItemRendererTemplateDefault from './src/types'

VkfFormItemRendererTemplateDefault.install = (app: App): void => {
  app.component(VkfFormItemRendererTemplateDefault.name, VkfFormItemRendererTemplateDefault)
}
export {
  VkfFormItemRendererTemplateDefault,
}
export default VkfFormItemRendererTemplateDefault
