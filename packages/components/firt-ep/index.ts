import { App } from 'vue'
import VkfFirtEp from './src/index.vue'
export * as __VkfFirtEp from './src/types'

VkfFirtEp.install = (app: App): void => {
  app.component(VkfFirtEp.name, VkfFirtEp)
}
export {
  VkfFirtEp,
}
export default VkfFirtEp
