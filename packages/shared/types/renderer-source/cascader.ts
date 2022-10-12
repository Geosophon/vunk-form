import { VkfCascader } from '@vunk-form/components/cascader'
import { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'

export interface VkfCascaderSource<P extends string = string> 
extends VueComponentPropsType<typeof VkfCascader>, BasicSource { 
  prop: P,
  templateType: 'VkfCascader',
}


