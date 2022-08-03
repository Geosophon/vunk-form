import { VkfInputNumber } from '@vunk-form/components/input-number'
import type { Merge, VueComponentPropsType } from '@vunk/core'


export type VkfInputNumberProps<T = undefined> = Merge<
  VueComponentPropsType<typeof VkfInputNumber>,
  T
> 

export type VkfInputNumberSource<P = string> = VkfInputNumberProps<{ 
  prop: P,
  templateType: 'VkfInputNumber',
}>


