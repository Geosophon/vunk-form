import ElementPlus from 'element-plus'
import Entry from '@vunk/form'
import VPApp, { NotFound, globals } from '../vitepress'
import { define } from '../utils/types'
import 'uno.css'
import './style.css'

import 'mapbox-gl/dist/mapbox-gl.css'
import '@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css'
import type { Theme } from 'vitepress'

import mapboxgl from 'mapbox-gl'
import '@arcgis/core/assets/esri/themes/light/main.css'
import '@vuesri/core/index.css'
mapboxgl.accessToken = 'MAPBOX_PUBLIC_TOKEN_REMOVED'

export default define<Theme>({
  NotFound,
  Layout: VPApp,
  enhanceApp: ({ app }) => {
    app.use(ElementPlus)
    app.use(Entry)
    globals.forEach(([name, Comp]) => {
      app.component(name, Comp)
    })
  },
})
