import { App } from 'vue'
import VkfInformationTag from './src/index.vue'
export * as __VkfInformationTag from './src/types'

VkfInformationTag.install = (app: App): void => {
  app.component(VkfInformationTag.name || 'VkfInformationTag', VkfInformationTag)
}
export {
  VkfInformationTag,
}
export default VkfInformationTag
