import { VkfInputLink } from '@vunk-form/components/input-link'
import type { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared'


export interface Source<P extends string = string> extends VueComponentPropsType<typeof VkfInputLink>, BasicSource { 
  prop: P,
  templateType: 'VkfInputLink',
}
