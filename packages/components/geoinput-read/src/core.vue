<script lang="tsx">
import { props, emits } from './ctx'
import { computed, defineComponent } from 'vue'
import { VkfInput, _VkfInputCtx } from '@vunk-form/components/input'
import AppendVue from './append.vue'
import { useMap, VmGeojsonLayer, _VmGeojsonLayerCtx } from '@vumap/core'
import { fitGeojson } from '@vumap/core/shared/utils'
import { ElIcon } from 'element-plus'
import { MapLocation } from '@element-plus/icons-vue'
export default defineComponent({
  name: 'VkfGeoinputReadCore',
  components: {
    VkfInput,
    VmGeojsonLayer,
    ElIcon,
    MapLocation,
  },
  emits,
  props,
  setup (props, { emit }) {
    const inputBindProps = _VkfInputCtx.createBindProps(props, [
      'inputSlots',
      'readonly',
      'modelValue',
      'type',
      'id',
    ])
    const inputOnEmits = _VkfInputCtx.createOnEmits(emit, ['update:modelValue'])

    const mapBindProps = _VmGeojsonLayerCtx.createBindProps(props, ['data', 'type', 'paint'])
    const mapOnEmits = _VmGeojsonLayerCtx.createOnEmits(emit, ['change'])

    const map = useMap()
    const geoType = computed(() => {
      if (props.type) return props.type
      const typeRaw = props.modelValue?.features[0]?.geometry?.type
      const typeRawTo = {
        LineString: 'line',
        Polygon: 'fill',
        MultiLineString: 'line',
        MultiPolygon: 'fill',
      }
      return typeRawTo[typeRaw] || 'fill'
    })

    const paintFromEditStyles = computed(() => {

      return props.editStyles.reduce((a, c) => {
        if (geoType.value === 'fill') {
          if (
            c.id.includes('polygon-fill-inactive') 
            || c.id.includes('polygon-stroke-inactive')
          ) {
            const cPaint = c.paint as mapboxgl.FillPaint
            a = { 
              ...a,
              ...cPaint,
            }
          }
        }

        if (geoType.value === 'line') {
          if (
            c.id.includes('line-inactive')
          ) {
            const cPaint = c.paint as mapboxgl.LinePaint
            a = { 
              ...a,
              ...cPaint,
            }
          }
        }
        
        return a
      }, {} as mapboxgl.FillPaint | mapboxgl.LinePaint)

    })

    const mapFit = () => {
      fitGeojson(map, props.modelValue, {
        duration: 1500,
      })
    }
  

    const append = () => <AppendVue
      onMapLocationClick={ mapFit }
    ></AppendVue>

    return {
      mapFit,
      inputBindProps,
      inputOnEmits,
      mapBindProps,
      mapOnEmits,
      append,
      geoType,
      paintFromEditStyles,
    }
  },
})
</script>
<template>
  <VkfInput 
    :readonly="true"
    :modelValue="JSON.stringify(modelValue)"
    v-bind="inputBindProps"
    v-on="inputOnEmits"
    :inputSlots="{
      append
    }"
    v-show="!custom"
  ></VkfInput>

  <slot :mapFit="mapFit" v-if="custom">
    <ElIcon :color="'var(--el-color-primary)'" @click="mapFit">
      <MapLocation></MapLocation>
    </ElIcon>
  </slot>

  <VmGeojsonLayer 
    v-bind="mapBindProps"
    :data="modelValue"
    :type="geoType"
    :paint="paint || paintFromEditStyles"
    v-on="mapOnEmits"
    @change="$emit('layerChange', $event)"
    @click="$emit('layerClick', $event)"
  ></VmGeojsonLayer>


</template>
<style>

</style>