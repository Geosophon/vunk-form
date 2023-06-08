import { VkfLinkInput } from '@vunk-form/components/link-input'
import type { Merge, VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'

export type VkfLinkInputProps<T = undefined> = Merge<
  VueComponentPropsType<typeof VkfLinkInput>,
  T
> 

export interface VkfLinkInputSource<P extends string = string> extends VkfLinkInputProps, BasicSource { 
  prop: P,
  templateType: 'VkfLinkInput',
}
