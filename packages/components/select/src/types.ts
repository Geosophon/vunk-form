import type { Func, VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'
import VkfSelect from './index.vue'

export type SelectSlots = {
  prefix?: Func
  empty?: Func
}

export interface Source<P extends string = string> extends VueComponentPropsType<typeof VkfSelect>, BasicSource{ 
  prop: P,
  templateType: 'VkfSelect',
}
