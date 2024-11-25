import { __VaSketch } from '@vuesri/core'
import { AnyFunc, Media, VueComponentPropsType } from '@vunk/core'
import { EDIT_TYPE } from './const'
import type { VkfEsriInputGeojson } from '@vunk-form/components/esri-input-geojson'
import { BasicSource } from '@vunk-form/shared'
import type { FeatureCollection } from 'geojson'
import GraphicsLayer from '@arcgis/core/layers/GraphicsLayer'
export interface EditTypeMedia extends Media {
  value: EDIT_TYPE
  availableCreatureTools: __VaSketch.AvailableCreatureTool[]
}



export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof VkfEsriInputGeojson>, 
BasicSource { 
  prop?: P | P[],
  templateType: 'VkfEsriInputGeojson',
}


export interface CustomSlotProps {
  setDialogShow: (show: boolean) => void
  fly: AnyFunc
  modelValue: FeatureCollection<any, any>
  layer: GraphicsLayer
  showMap: boolean
  
}
