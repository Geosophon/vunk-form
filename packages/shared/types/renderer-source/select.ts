import { VkfSelect } from '@vunk-form/components/select'
import type { Merge, VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'

export type VkfSelectProps<T = undefined> = Merge<
  VueComponentPropsType<typeof VkfSelect>,
  T
> 

export interface VkfSelectSource<P extends string = string> extends VkfSelectProps, BasicSource{ 
  prop: P,
  templateType: 'VkfSelect',
}

