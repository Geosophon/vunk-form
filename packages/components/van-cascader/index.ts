import { App } from 'vue'
import VkfVanCascader from './src/index.vue'
export * as __VkfVanCascader from './src/types'

VkfVanCascader.install = (app: App): void => {
  app.component(VkfVanCascader.name, VkfVanCascader)
}
export {
  VkfVanCascader,
}
export default VkfVanCascader
