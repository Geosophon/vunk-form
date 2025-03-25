import { VueComponentPropsType } from '@vunk/shared'
import type Core from './index.vue'
import { BasicSource } from '@vunk-form/shared'
import { Func } from '@vunk/core'


export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof Core>, BasicSource { 
  prop?: P | P[],
  templateType: 'VkfInputTag',
}

/**
 * 名称	详情	类型
  tag	作为tag的内容	 object
  prefix	InputTag 头部内容	—
  suffix	InputTag 尾部内容	—
 */
export interface InputTagSlots {
  tag?: Func<{ value: string, index: number }>
  prefix?: Func
  suffix?: Func
}


