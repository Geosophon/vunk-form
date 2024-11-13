import { App } from 'vue'
import VkfMonacoEditor from './src/index.vue'
export * as __VkfMonacoEditor from './src/types'

VkfMonacoEditor.install = (app: App): void => {
  app.component(VkfMonacoEditor.name || 'VkfMonacoEditor', VkfMonacoEditor)
}
export {
  VkfMonacoEditor,
}
export default VkfMonacoEditor
