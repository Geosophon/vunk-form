import VkfRadio from '@vunk-form/components/radio'
import { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'


export interface VkfRadioSource<P extends string = string> 
extends VueComponentPropsType<typeof VkfRadio>, BasicSource { 
  prop: P,
  templateType: 'VkfRadio',
}


