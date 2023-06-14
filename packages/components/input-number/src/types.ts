import { BasicSource } from '@vunk-form/shared'
import { VueComponentPropsType } from '@vunk/core'
import VkfInputNumber from './index.vue'

export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof VkfInputNumber>, BasicSource { 
  prop: P,
  templateType: 'VkfInputNumber',
}

export {}
