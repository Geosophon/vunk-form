import { App } from 'vue'
import VkfCascader from './src/index.vue'
export * as __VkfCascader from './src/types'
export * as _VkfCascaderCtx from './src/ctx'

VkfCascader.install = (app: App): void => {
  app.component(VkfCascader.name, VkfCascader)
}
export {
  VkfCascader,
}
export default VkfCascader
