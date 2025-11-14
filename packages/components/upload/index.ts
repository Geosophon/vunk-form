import { App } from 'vue'
import VkfUpload from './src/wraper.vue'
export * as __VkfUpload from './src/types'
export * as _VkfUploadCtx from './src/ctx'

VkfUpload.install = (app: App): void => {
  app.component(VkfUpload.name || 'VkfUpload', VkfUpload)
}
export {
  VkfUpload,
}
export default VkfUpload
