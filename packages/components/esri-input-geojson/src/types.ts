import { __VaSketch } from '@vuesri/core'
import { Media, VueComponentPropsType } from '@vunk/core'
import { EDIT_TYPE } from './const'
import type { VkfEsriInputGeojson } from '@vunk-form/components/esri-input-geojson'
import { BasicSource } from '@vunk-form/shared'

export interface EditTypeMedia extends Media {
  value: EDIT_TYPE
  availableCreatureTools: __VaSketch.AvailableCreatureTool[]
}



export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof VkfEsriInputGeojson>, 
BasicSource { 
  prop?: P,
  templateType: 'VkfEsriInputGeojson',
}
