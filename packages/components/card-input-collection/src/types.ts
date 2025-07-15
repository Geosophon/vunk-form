import { AnyFunc, VueComponentPropsType } from '@vunk/shared'
import Core from './index.vue'
import { BasicSource } from '@vunk-form/shared'

export interface Source<P = string> 
extends VueComponentPropsType<typeof Core>, BasicSource { 
  prop?: P,
  templateType: 'VkfCardInputCollection',
}

export interface Slots {
  options: AnyFunc
}


