import { _VkfInputCtx } from '@vunk-form/components/input'
import type { PropType } from 'vue'
import type { FeatureCollection, Geometry } from 'geojson'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { EDIT_TYPE, EMPTY_FEATURE_COLLECTION } from './const'


export const props = {
  ..._VkfInputCtx.props,

  viewComponent: null,
  viewComponentAttrs: null,
  readonly: {
    type: Boolean,
    default: undefined,
  },
  
  view: {
    type: Object as PropType<__esri.MapView>,
  },
  
  editTypes: {
    type: [Array, String] as PropType<EDIT_TYPE[]|EDIT_TYPE>,
    default: () => 'polygon',
  },

  viewModelActiveFillSymbol: {
    type: Object as PropType<any>,
    default: () => ({ // 红色虚线，无色填充
      type: 'simple-fill',
      color: [0, 0, 0, 0],
      style: 'solid',
      outline: {
        color: [255, 0, 0, 1],
        width: 2,
        style: 'dash',
      },
    }),
  },
  viewModelActiveLineSymbol: null,
  viewModelActivePointSymbol: null,

  modelValue: {
    type: Object as PropType<
      FeatureCollection<Geometry, any>
    >,
    default: () => EMPTY_FEATURE_COLLECTION,
  },


  multiple: {
    type: Boolean,
    default: true,
  },


  skipSave: {
    type: Boolean,
    default: false,
  },

    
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
    default: undefined,
  },

  flying: {
    type: Boolean,
    default: false,
  },

  layerIndex: {
    type: Number,
    default: 100,
  },
  
  visibleElements: {
    type: Object as PropType<__esri.SketchProperties['visibleElements']>,
    default: undefined,
  },
}

export const createBindProps = bindPropsFactory(props)



export const emits = {
  ..._VkfInputCtx.emits,
  'update:modelValue': (e: FeatureCollection) => e,
  'update:flying': null,
  
  /**
   * 点击地图定位按钮
   */
  'appendFly': null,
  appendEdit: null,
}

export const createOnEmits = onEmitsFactory(emits)
