import { BasicSource } from '@vunk-form/shared'
import { VueComponentPropsType } from '@vunk/core'
import VkfSwitch from './index.vue'


export interface Source<P extends string = string> extends VueComponentPropsType<typeof VkfSwitch>, BasicSource { 
  prop: P,
  templateType: 'VkfSwitch',
}


export {}