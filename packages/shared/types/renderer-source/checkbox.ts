import { VkfCheckbox } from '@vunk-form/components/checkbox'
import { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'

export interface VkfCheckboxSource<P extends string = string> 
extends VueComponentPropsType<typeof VkfCheckbox>, BasicSource { 
  prop: P,
  templateType: 'VkfCheckbox',
}


