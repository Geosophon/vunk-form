import { App } from 'vue'
import VkfForm from './src/index.vue'

VkfForm.install = (app: App): void => {
  app.component(VkfForm.name, VkfForm)
}


export * as _VkfFormCtx from './src/ctx'

export {
  VkfForm,
}
export default VkfForm
