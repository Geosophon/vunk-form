import { App } from 'vue'
import VkfInputLink from './src/index.vue'
export * as __VkfInputLink from './src/types'

VkfInputLink.install = (app: App): void => {
  app.component(VkfInputLink.name, VkfInputLink)
}
export {
  VkfInputLink,
}
export default VkfInputLink
