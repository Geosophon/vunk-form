import { App } from 'vue'
import VkfTemplatesDefault from './src/index.vue'
export * as __VkfTemplatesDefault from './src/types'

VkfTemplatesDefault.install = (app: App): void => {
  app.component(
    VkfTemplatesDefault.name || 'VkfTemplatesDefault', VkfTemplatesDefault,
  )
}
export {
  VkfTemplatesDefault,
}
export default VkfTemplatesDefault
