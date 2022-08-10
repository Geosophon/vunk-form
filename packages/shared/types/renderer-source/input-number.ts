import { VkfInputNumber } from '@vunk-form/components/input-number'
import type { Merge, VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'


export type VkfInputNumberProps<T = undefined> = Merge<
  VueComponentPropsType<typeof VkfInputNumber>,
  T
> 

export interface VkfInputNumberSource<P extends string = string> 
extends VkfInputNumberProps, BasicSource { 
  prop: P,
  templateType: 'VkfInputNumber',
}


