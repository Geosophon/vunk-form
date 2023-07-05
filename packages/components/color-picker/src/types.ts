import { VkfColorPicker } from '@vunk-form/components/color-picker'
import { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared'

export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof VkfColorPicker>, BasicSource { 
  prop: P,
  templateType: 'VkfColorPicker',
}


