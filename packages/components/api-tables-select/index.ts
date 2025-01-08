import { App } from 'vue'
import VkfApiTablesSelect from './src/index.vue'
export * as __VkfApiTablesSelect from './src/types'

VkfApiTablesSelect.install = (app: App): void => {
  app.component(VkfApiTablesSelect.name || 'VkfApiTablesSelect', VkfApiTablesSelect)
}
export {
  VkfApiTablesSelect,
}
export default VkfApiTablesSelect
