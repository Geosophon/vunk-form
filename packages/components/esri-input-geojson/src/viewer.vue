<script lang="ts">
import { PropType, defineComponent, provide } from 'vue'
import { VaTdtBasemap, VaMapView } from '@vuesri/core'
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
  <VaMapView v-if="!view">
    <VaTdtBasemap></VaTdtBasemap>
    <slot></slot>
  </VaMapView>

  <slot v-else></slot>
</template>
