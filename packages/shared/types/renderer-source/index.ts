import type { ComponentSource } from './compoent'
import type { VkfDatePickerSource } from './date-picker'
import type { VkfInputSource } from './input'
import type { VkfSelectSource } from './select'
import type { VkfSwitchSource } from './switch'

export * from './compoent'
export *  from './date-picker'
export *  from './input'
export * from './select'
export *  from './switch'

export type FormItemRendererSource<P = string> = 
VkfInputSource<P> 
| VkfSwitchSource<P> 
| VkfSelectSource<P>
| VkfDatePickerSource<P>
| ComponentSource
