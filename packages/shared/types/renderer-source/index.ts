import { ComponentSource } from './compoent'
import { VkfDatePickerSource } from './date-picker'
import { VkfInputSource } from './input'
import { VkfSelectSource } from './select'
import { VkfSwitchSource } from './switch'


export type FormItemRendererSource<P = string> = 
VkfInputSource<P> 
| VkfSwitchSource<P> 
| VkfSelectSource<P>
| VkfDatePickerSource<P>
| ComponentSource
