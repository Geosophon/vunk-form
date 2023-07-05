import { _VkfInputCtx } from '@vunk-form/components/input'
import { EMPTY_FEATURE_COLLECTION } from '@vumap/core/shared/static'
import { PropType, RendererElement } from 'vue'
import { FeatureCollection, Geometry } from 'geojson'
import { __VmControlDraw } from '@vumap/core/components/control-draw'
import { EditType, Slots } from './types'
import type { LngLatLike } from 'mapbox-gl'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'

export const props = {
  ..._VkfInputCtx.props,
  showMap: {
    type: Boolean,
    default: false,
  },

  dialogEdit: {
    type: Boolean,
    default: true,
  },
  dialogEditFullscreen: {
    type: Boolean,
    default: true,
  },
  dialogEditTitle: {
    type: String,
    default: '绘制图斑',
  },

  modelValue: {
    type: Object as PropType<
      FeatureCollection<Geometry, any>
    >,
    default: () => EMPTY_FEATURE_COLLECTION,
  },

  editControls: {
    type: Array as PropType<EditType[]>,
    default: () =>  ['trash'],
  },
  editTypes: {
    type: [Array, String] as PropType<EditType[]|EditType>,
    default: () => 'polygon',
  },

  multiple: {
    type: Boolean,
    default: true,
  },

  mapTo: {
    type: [Object, String] as PropType<RendererElement|string>,
    default: undefined,
  },
  mapCenter: {
    type: [Object, Array] as PropType<LngLatLike>, 
    default: [120, 30],
  },
  editStyles: {
    type: Array as PropType<__VmControlDraw.StyleLayer[]>,
    default: () => [],
  },

  slots: {
    type: Object as PropType<Slots>,
    default: () => ({}),
  },

  spikSave: {
    type: Boolean,
    default: false,
  },
  
}

export const createBindProps = bindPropsFactory(props)



export const emits = {
  ..._VkfInputCtx.emits,
  'update:modelValue': (e: FeatureCollection) => e,
  'editUpdate': (e: __VmControlDraw.UpdateEvent) => e,
}

export const createOnEmits = onEmitsFactory(emits)
