import type { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared'
import VkfSelect from './index.vue'
import { AnyFunc } from '@vunk/shared'


export type SelectSlotsType = 'prefix' | 'empty' | 'label' | 'header' | 'footer' | 'tag' | 'loading' | 'label'

export type SelectSlots = Partial<Record<SelectSlotsType, AnyFunc>> 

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
