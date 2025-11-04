import { App } from 'vue'
import VkfInputFile from './src/index.vue'
import VkfInputFileTemplate from './src/template.vue'
export * as __VkfInputFile from './src/types'

VkfInputFile.install = (app: App): void => {
  app.component(VkfInputFile.name || 'VkfInputFile', VkfInputFile)
}
export {
  VkfInputFile,
  VkfInputFileTemplate,
}
export default VkfInputFile
