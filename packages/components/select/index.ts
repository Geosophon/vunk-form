import { App } from 'vue'
import VkfSelect from './src/index.vue'
export * as __VkfSelect from './src/types'
export * as _VkfSelectCtx from './src/ctx'

VkfSelect.install = (app: App): void => {
  app.component(VkfSelect.name!, VkfSelect)
}
export {
  VkfSelect,
}
export default VkfSelect
