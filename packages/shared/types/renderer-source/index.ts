import type { ComponentSource } from './compoent'
import type { VkfDatePickerSource } from './date-picker'
import type { VkfInputSource } from './input'
import type { VkfSelectSource } from './select'
import type { VkfSwitchSource } from './switch'
import type { VkfInputNumberSource } from './input-number'

export * from './compoent'
export *  from './date-picker'
export *  from './input'
export * from './select'
export *  from './switch'
export * from './input-number'

export type FormItemRendererSource<P extends string = string> = 
VkfInputSource<P> 
| VkfSwitchSource<P> 
| VkfSelectSource<P>
| VkfDatePickerSource<P>
| VkfInputNumberSource<P>
| ComponentSource
