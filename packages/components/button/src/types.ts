import { Func, VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared'
import VkfButton from './index.vue'

export interface ButtonSlots  {
  loading: Func
  icon: Func
  default: Func
}

export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof VkfButton>, BasicSource { 
  prop?: P | P[],
  templateType: 'VkfButton',
}


export {}
