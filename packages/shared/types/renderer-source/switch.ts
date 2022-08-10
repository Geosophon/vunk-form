import { VkfSwitch } from '@vunk-form/components/switch'
import type { Merge, VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'

export type VkfSwitchProps<T = undefined> = Merge<
  VueComponentPropsType<typeof VkfSwitch>,
  T
> 

export interface VkfSwitchSource<P extends string = string> extends VkfSwitchProps, BasicSource { 
  prop: P,
  templateType: 'VkfSwitch',
}
