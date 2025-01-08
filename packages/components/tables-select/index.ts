import { App } from 'vue'
import VkfTablesSelect from './src/index.vue'
export * as __VkfTablesSelect from './src/types'
export * as _VkfTablesSelectCtx from './src/ctx'

VkfTablesSelect.install = (app: App): void => {
  app.component(VkfTablesSelect.name || 'VkfTablesSelect', VkfTablesSelect)
}
export {
  VkfTablesSelect,
}
export default VkfTablesSelect
