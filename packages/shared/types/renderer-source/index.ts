import type { ComponentSource } from './compoent'
import type { VkfDatePickerSource } from './date-picker'
import type { VkfInputSource } from './input'
import type { VkfSelectSource } from './select'
import type { VkfSwitchSource } from './switch'
import type { VkfInputNumberSource } from './input-number'
import type { VkfRadioSource } from './radio'
import type { VkfCheckboxSource } from './checkbox'
import type { VkfUploadSource } from './upload'
import type { VkfColorPickerSource } from './color-picker'
import type { VkfButtonSource } from './button'
import type { VkfCascaderSource } from './cascader'
import type { VkfLinkInputSource } from './link-input'

export * from './compoent'
export * from './date-picker'
export * from './input'
export * from './select'
export * from './switch'
export * from './input-number'
export * from './radio'
export * from './checkbox'
export * from './upload'
export * from './color-picker'
export * from './button'
export * from './cascader'
export * from './link-input'

export type FormItemRendererSource<P extends string = string> = 
VkfInputSource<P> 
| VkfSwitchSource<P> 
| VkfSelectSource<P>
| VkfDatePickerSource<P>
| VkfInputNumberSource<P>
| VkfRadioSource<P>
| VkfCheckboxSource<P>
| VkfUploadSource<P>
| VkfColorPickerSource<P>
| VkfButtonSource<P>
| VkfCascaderSource<P>
| VkfLinkInputSource<P>
| ComponentSource




