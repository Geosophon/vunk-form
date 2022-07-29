import { VkfSwitch } from '@vunk-form/components/switch'
import type { Merge, VueComponentPropsType } from '@vunk/core'

export type VkfSwitchProps<T = undefined> = Merge<
  VueComponentPropsType<typeof VkfSwitch>,
  T
> 

export type VkfSwitchSource<P = string> = VkfSwitchProps<{ 
  prop: P,
  templateType: 'VkfSwitch',
}>
