import { App } from 'vue'
import VkfEsriInputGeojson from './src/index.vue'
export * as __VkfEsriInputGeojson from './src/types'
export * as _VkfEsriInputGeojsonCtx from './src/ctx'
export * from './src/const'

VkfEsriInputGeojson.install = (app: App): void => {
  app.component(VkfEsriInputGeojson.name, VkfEsriInputGeojson)
}
export {
  VkfEsriInputGeojson,
}
export default VkfEsriInputGeojson
