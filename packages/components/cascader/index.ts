import { App } from 'vue'
import VkfCascader from './src/index.vue'
export * as __VkfCascader from './src/types'

VkfCascader.install = (app: App): void => {
  app.component(VkfCascader.name, VkfCascader)
}
export {
  VkfCascader,
}
export default VkfCascader
