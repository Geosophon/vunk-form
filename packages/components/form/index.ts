import { App } from 'vue'
import VkfForm from './src/index.vue'
export * as __VkfForm from './src/types'

VkfForm.install = (app: App): void => {
  app.component(VkfForm.name, VkfForm)
}


export * as _VkfFormCtx from './src/ctx'

export {
  VkfForm,
}
export default VkfForm
