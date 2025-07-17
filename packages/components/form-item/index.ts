import { App } from 'vue'
import VkfFormItem from './src/index.vue'
export * as __VkfFormItem from './src/types'
export * as _VkfFormItemCtx from './src/ctx'

VkfFormItem.install = (app: App): void => {
  app.component(VkfFormItem.name!, VkfFormItem)
}
export {
  VkfFormItem,
}
export default VkfFormItem
