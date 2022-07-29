import { VkfSelect } from '@vunk-form/components/select'
import type { Merge, VueComponentPropsType } from '@vunk/core'

export type VkfSelectProps<T = undefined> = Merge<
  VueComponentPropsType<typeof VkfSelect>,
  T
> 

export type VkfSelectSource<P = string> = VkfSelectProps<{ 
  prop: P,
  templateType: 'VkfSelect',
}>

