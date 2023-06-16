import { VkfCheckbox } from '@vunk-form/components/checkbox'
import { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared'

export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof VkfCheckbox>, BasicSource { 
  prop: P,
  templateType: 'VkfCheckbox',
}

export {}
