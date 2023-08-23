
import { BasicSource } from '@vunk-form/shared'
import { VueComponentPropsType } from '@vunk/core'
import { VkfSlider } from '@vunk-form/components/slider'

export interface Source<P extends string = string> extends VueComponentPropsType<typeof VkfSlider>, BasicSource { 
  prop: P,
  templateType: 'VkfSlider',
}

