import type { App } from 'vue'
import VkfDialogInputCollection from './src/index.vue'

export * as __VkfDialogInputCollection from './src/types'

VkfDialogInputCollection.install = (app: App): void => {
  app.component(VkfDialogInputCollection.name || 'VkfDialogInputCollection', VkfDialogInputCollection)
}
export {
  VkfDialogInputCollection,
}
export default VkfDialogInputCollection
