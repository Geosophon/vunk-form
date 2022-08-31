import { VkfButton } from '@vunk-form/components/button'
import { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'

export interface VkfButtonSource<P extends string = string> 
extends VueComponentPropsType<typeof VkfButton>, BasicSource { 
  prop?: P,
  templateType: 'VkfButton',
}
