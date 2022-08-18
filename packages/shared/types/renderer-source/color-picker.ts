import { VkfColorPicker } from '@vunk-form/components/color-picker'
import { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'

export interface VkfColorPickerSource<P extends string = string> 
extends VueComponentPropsType<typeof VkfColorPicker>, BasicSource { 
  prop: P,
  templateType: 'VkfColorPicker',
}


