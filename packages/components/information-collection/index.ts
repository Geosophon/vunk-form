import { App } from 'vue'
import VkfInformationCollection from './src/index.vue'
export * as __VkfInformationCollection from './src/types'

VkfInformationCollection.install = (app: App): void => {
  app.component(VkfInformationCollection.name || 'VkfInformationCollection', VkfInformationCollection)
}
export {
  VkfInformationCollection,
}
export default VkfInformationCollection
