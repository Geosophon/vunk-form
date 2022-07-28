import { App } from 'vue'
import VkfFormItemRenderer from './src/index.vue'
export * as __VkfFormItemRenderer from './src/types'
export * from './src/symbols'

VkfFormItemRenderer.install = (app: App): void => {
  app.component(VkfFormItemRenderer.name, VkfFormItemRenderer)
}
export {
  VkfFormItemRenderer,
}
export default VkfFormItemRenderer
