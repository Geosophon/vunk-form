import { App } from 'vue'
import VkfTemplatesVariant from './src/index.vue'
export * as __VkfTemplatesVariant from './src/types'

VkfTemplatesVariant.install = (app: App): void => {
  app.component(VkfTemplatesVariant.name || 'VkfTemplatesVariant', VkfTemplatesVariant)
}
export {
  VkfTemplatesVariant,
}
export default VkfTemplatesVariant
