import type { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared'
import VkfSelect from './index.vue'
import { AnyFunc } from '@vunk/shared'

export type SelectSlots = {
  prefix?: AnyFunc
  empty?: AnyFunc
  label?: AnyFunc
}

export interface Source<P = string> extends VueComponentPropsType<typeof VkfSelect>, BasicSource{ 
  prop: P,
  templateType: 'VkfSelect',
}


export interface Props {
  label?: string;
  value?: string;
  disabled?: string;
  options?: string;
}
