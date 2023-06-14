import { VkfLinkInput } from '@vunk-form/components/link-input'
import type { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'


export interface Source<P extends string = string> extends VueComponentPropsType<typeof VkfLinkInput>, BasicSource { 
  prop: P,
  templateType: 'VkfLinkInput',
}
