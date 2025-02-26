import { AnyFunc, VueComponentPropsType } from '@vunk/shared'
import Core from './index.vue'
import { BasicSource } from '@vunk-form/shared'

export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof Core>, BasicSource { 
  prop?: P | P[],
  templateType: 'VkfCardInputCollection',
}

export interface Slots {
  options: AnyFunc
}


