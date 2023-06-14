import { BasicSource } from '@vunk-form/shared'
import { VueComponentPropsType } from '@vunk/core'
import VkfRadio from './index.vue'

export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof VkfRadio>, BasicSource { 
  prop: P,
  templateType: 'VkfRadio',
}

export {}
