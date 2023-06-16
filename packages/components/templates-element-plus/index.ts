import { App } from 'vue'
import VkfTemplatesElementPlus from './src/index.vue'
export * as __VkfTemplatesElementPlus from './src/types'

VkfTemplatesElementPlus.install = (app: App): void => {
  app.component(VkfTemplatesElementPlus.name, VkfTemplatesElementPlus)
}
export {
  VkfTemplatesElementPlus,
}
export default VkfTemplatesElementPlus
