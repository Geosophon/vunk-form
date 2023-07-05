import { App } from 'vue'
import VkfCascader from './src/index.vue'
export * as __VkfCascader from './src/types'
export * as _VkfCascaderCtx from './src/ctx'
export * as _VkfCascaderUse from './src/use'

VkfCascader.install = (app: App): void => {
  app.component(VkfCascader.name, VkfCascader)
}
export {
  VkfCascader,
}
export default VkfCascader
