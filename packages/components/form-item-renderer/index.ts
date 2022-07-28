import { App } from 'vue'
import VkFormItemRenderer from './src/index.vue'
export * as __VkFormItemRenderer from './src/types'
export * from './src/symbols'

VkFormItemRenderer.install = (app: App): void => {
  app.component(VkFormItemRenderer.name, VkFormItemRenderer)
}
export {
  VkFormItemRenderer,
}
export default VkFormItemRenderer
