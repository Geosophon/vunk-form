import type { BasicSource } from '@vunk-form/shared'
import type { VueComponentPropsType } from '@vunk/core'
import VkfSwitch from './index.vue'


export interface Source<P = string> extends VueComponentPropsType<typeof VkfSwitch>, BasicSource { 
  prop: P,
  templateType: 'VkfSwitch',
}


