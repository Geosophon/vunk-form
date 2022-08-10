import { VkfInput } from '@vunk-form/components/input'
import type { Merge, VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'

export type VkfInputProps<T = undefined> = Merge<
  VueComponentPropsType<typeof VkfInput>,
  T
> 

export interface VkfInputSource<P extends string = string> extends VkfInputProps, BasicSource { 
  prop: P,
  templateType: 'VkfInput',
}


