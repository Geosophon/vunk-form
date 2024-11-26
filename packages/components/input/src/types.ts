import type { Func, VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared'
import VkfInput from './index.vue'

export type InputSlots = {
  prefix?: Func
  suffix?: Func
  prepend?: Func
  append?: Func
}

export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof VkfInput>, BasicSource { 
  prop?: P | P[],
  templateType: 'VkfInput',
}


