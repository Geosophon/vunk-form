import { App } from 'vue'
import VkfInputCollection from './src/index.vue'
export * as __VkfInputCollection from './src/types'

VkfInputCollection.install = (app: App): void => {
  app.component(VkfInputCollection.name || 'VkfInputCollection', VkfInputCollection)
}
export {
  VkfInputCollection,
}
export default VkfInputCollection
