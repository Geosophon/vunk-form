import { VkfInput } from '@vunk-form/components/input'
import type { Merge, VueComponentPropsType } from '@vunk/core'


export type VkfInputProps<T = undefined> = Merge<
  VueComponentPropsType<typeof VkfInput>,
  T
> 

export type VkfInputSource<P = string> = VkfInputProps<{ 
  prop: P,
  templateType: 'VkfInput',
}>


