import { App } from 'vue'
import VkfForm from './src/index.vue'

VkfForm.install = (app: App): void => {
  app.component(VkfForm.name, VkfForm)
}


export * as _VkfFormCtx from './src/ctx'
export * as _VkfFormUtils from './src/utils'
export {
  VkfForm,
}
export default VkfForm
