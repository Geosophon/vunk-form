import { App } from 'vue'
import VkfTemplateInstancesProvider from './src/index.vue'

VkfTemplateInstancesProvider.install = (app: App): void => {
  app.component(VkfTemplateInstancesProvider.name || 'VkfTemplateInstancesProvider', VkfTemplateInstancesProvider)
}
export {
  VkfTemplateInstancesProvider,
}
export default VkfTemplateInstancesProvider
