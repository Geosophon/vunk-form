import { App } from 'vue'
import VkfUploadPlus from './src/index.vue'
export * as __VkfUploadPlus from './src/types'
export * as _VkfUploadPlusConst  from './src/const'
export * as _VkfUploadPlusApi  from './src/api'

VkfUploadPlus.install = (app: App): void => {
  app.component(VkfUploadPlus.name, VkfUploadPlus)
}
export {
  VkfUploadPlus,
}
export default VkfUploadPlus
