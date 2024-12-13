import { App } from 'vue'
import VkfRendererData from './src/index.vue'
export * as __VkfRendererData from './src/types'

VkfRendererData.install = (app: App): void => {
  app.component(VkfRendererData.name || 'VkfRendererData', VkfRendererData)
}
export {
  VkfRendererData,
}
export default VkfRendererData
