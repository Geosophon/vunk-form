import { App } from 'vue'
import VkfUpload from './src/index.vue'
export * as __VkfUpload from './src/types'

VkfUpload.install = (app: App): void => {
  app.component(VkfUpload.name, VkfUpload)
}
export {
  VkfUpload,
}
export default VkfUpload
