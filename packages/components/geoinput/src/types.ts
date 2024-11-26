import { AnyFunc, VueComponentPropsType } from '@vunk/core'
import VkfGeoinput from './index.vue'
import { BasicSource } from '@vunk-form/shared'

export type EditType = 'point' | 'polygon' |'line_string'| 'trash'
export type Slots = {
  map: AnyFunc
}


export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof VkfGeoinput>, BasicSource { 
  prop?: P | P[],
  templateType: 'VkfGeoinput',
}


export { }
