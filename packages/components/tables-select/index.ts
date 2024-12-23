import { App } from 'vue'
import VkfTablesSelect from './src/index.vue'
export * as __VkfTablesSelect from './src/types'

VkfTablesSelect.install = (app: App): void => {
  app.component(VkfTablesSelect.name || 'VkfTablesSelect', VkfTablesSelect)
}
export {
  VkfTablesSelect,
}
export default VkfTablesSelect
