import { App } from 'vue'
import VkfCardInputCollection from './src/index.vue'
export * as __VkfCardInputCollection from './src/types'

VkfCardInputCollection.install = (app: App): void => {
  app.component(VkfCardInputCollection.name || 'VkfCardInputCollection', VkfCardInputCollection)
}
export {
  VkfCardInputCollection,
}
export default VkfCardInputCollection
