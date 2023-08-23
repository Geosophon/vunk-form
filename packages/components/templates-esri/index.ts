import { App } from 'vue'
import VkfTemplatesEsri from './src/index.vue'
export * as __VkfTemplatesEsri from './src/types'

VkfTemplatesEsri.install = (app: App): void => {
  app.component(VkfTemplatesEsri.name, VkfTemplatesEsri)
}
export {
  VkfTemplatesEsri,
}
export default VkfTemplatesEsri
