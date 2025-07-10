import { App } from 'vue'
import VkfEditableText from './src/index.vue'
export * as __VkfEditableText from './src/types'

VkfEditableText.install = (app: App): void => {
  app.component(VkfEditableText.name || 'VkfEditableText', VkfEditableText)
}
export {
  VkfEditableText,
}
export default VkfEditableText
