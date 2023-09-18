<script lang="ts">
import { PropType, defineComponent, provide } from 'vue'
import { VaTdtBasemap, VaMapView } from '@vuesri/core'
import DefaultView from './default-view.vue'
import MapView from '@arcgis/core/views/MapView'
import SceneView from '@arcgis/core/views/SceneView'
export default defineComponent({
  components: {
    VaTdtBasemap,
    VaMapView,
  },
  props: {
    view: {
      type: Object as PropType<__esri.MapView>,
      default: undefined,
    },
    viewComponent: {
      type: [Object, Function] as PropType<any>,
      default: () => DefaultView,
    },
    viewComponentAttrs: {
      type: Object as PropType<any>,
      default: () => ({}),
    },
  },
  setup (props) {

    if (props.view) {
      provide('vaView', props.view)
      if (props.view instanceof MapView) {
        provide('vaMapView', props.view)
      }
      if (props.view instanceof SceneView) {
        provide('vaSceneView', props.view)
      }
    }

    return {}
  },
})
</script>
<template>
  <component 
    v-if="!view"
    :is="viewComponent" 
    v-bind="viewComponentAttrs"
  >
    <slot></slot>
  </component>

  <slot v-else></slot>
</template>
