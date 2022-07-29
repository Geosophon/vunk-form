import { App } from 'vue'
import VkfSwitch from './src/index.vue'
export * as __VkfSwitch from './src/types'

VkfSwitch.install = (app: App): void => {
  app.component(VkfSwitch.name, VkfSwitch)
}
export {
  VkfSwitch,
}
export default VkfSwitch
