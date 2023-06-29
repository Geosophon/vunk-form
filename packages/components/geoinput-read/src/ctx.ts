import { _VkfInputCtx } from '@vunk-form/components/input'
import { PropType } from 'vue'
import type { FeatureCollection } from 'geojson'
import { EMPTY_FEATURE_COLLECTION } from '@vumap/core/shared/static'
import { _VmGeojsonLayerCtx, __VmGeojsonLayer } from '@vumap/core/components/geojson-layer'
import { __VmControlDraw } from '@vumap/core/components/control-draw'
import { __VkfGeoinput } from '@vunk-form/components/geoinput'
import { FillPaint, LinePaint } from 'mapbox-gl'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { pickObject } from '@vunk/core/shared/utils-object'


export const props = {
  ..._VkfInputCtx.props,
  ..._VmGeojsonLayerCtx.props,
  modelValue: {
    type: Object as PropType<
      FeatureCollection<any, any>
    >,
    default: () => EMPTY_FEATURE_COLLECTION,
  },
  
  editStyles: {
    type: Array as PropType<__VmControlDraw.StyleLayer[]>,
    default: () => [],
  },
  editTypes: {
    type: [Array, String] as PropType<__VkfGeoinput.EditType[]|__VkfGeoinput.EditType>,
    default: 'polygon',
  },

  paint: {
    type: Object as PropType<FillPaint|LinePaint>,
    default: undefined,
  },
  type: {
    type: String,
    default: undefined,
  },
  
  custom: {
    type: Boolean,
    default: false,
  },
  
  showMap: {
    type: Boolean,
    default: false,
  },

}
export const createBindProps = bindPropsFactory(props)

export const emits = {

  ...pickObject(_VmGeojsonLayerCtx.emits, {
    excludes: ['click'],
  }),
  ..._VkfInputCtx.emits,
  
  'layerChange': (layer: __VmGeojsonLayer.LoadEvent) => layer,
  'update:modelValue': (e: FeatureCollection) => e,
  'layerClick': (e: __VmGeojsonLayer.ClickEvent) => e,
  
}

export const createOnEmits = onEmitsFactory(emits)
