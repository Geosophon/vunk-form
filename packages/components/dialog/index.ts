import { App } from 'vue'
import VkfDialog from './src/index.vue'
export * as __VkfDialog from './src/types'

VkfDialog.install = (app: App): void => {
  app.component(VkfDialog.name || 'VkfDialog', VkfDialog)
}
export {
  VkfDialog,
}
export default VkfDialog
