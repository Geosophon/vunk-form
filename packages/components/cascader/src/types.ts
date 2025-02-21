import { VkfCascader } from '@vunk-form/components/cascader'
import { Func, VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared'
import { CascaderNode } from 'element-plus'

export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof VkfCascader>, BasicSource { 
  prop: P,
  templateType: 'VkfCascader',
}


export interface CascaderSlots {
  default: Func<{
    node: any,
    data: any
  }>
  empty: Func,
  prefix: Func,
  suggestionItem: Func<{
    item: CascaderNode
  }>

}

