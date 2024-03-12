import { App } from 'vue'
import VkfDownloadPlus from './src/index.vue'
export * as __VkfDownloadPlus from './src/types'

VkfDownloadPlus.install = (app: App): void => {
  app.component(
    VkfDownloadPlus.name || 'VkfDownloadPlus',
    VkfDownloadPlus,
  )
}
export {
  VkfDownloadPlus,
}
export default VkfDownloadPlus
