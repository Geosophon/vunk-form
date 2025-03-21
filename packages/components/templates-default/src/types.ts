import { BasicSource } from '@vunk-form/shared'
import { __VkfButton } from '@vunk-form/components/button'
import { __VkfInput } from '@vunk-form/components/input'
import { __VkfDatePicker } from '@vunk-form/components/date-picker'
import { __VkfSelect } from '@vunk-form/components/select'
import { __VkfSwitch } from '@vunk-form/components/switch'
import { __VkfInputNumber } from '@vunk-form/components/input-number'
import { __VkfRadio } from '@vunk-form/components/radio'
import { __VkfCheckbox } from '@vunk-form/components/checkbox'
import { __VkfUpload } from '@vunk-form/components/upload'
import { __VkfColorPicker } from '@vunk-form/components/color-picker'
import { __VkfCascader } from '@vunk-form/components/cascader'
import { __VkfInputLink } from '@vunk-form/components/input-link'
import { __VkfSlider } from '@vunk-form/components/slider'
import { __VkfInputTag } from '@vunk-form/components/input-tag'
import { IntoUndefined, Func } from '@vunk/core'


export type VkfButtonSource<P extends string = string>  = __VkfButton.Source<P>
export type VkfInputSource<P extends string = string>  = __VkfInput.Source<P>
export type VkfDatePickerSource<P extends string = string>  = __VkfDatePicker.Source<P>
export type VkfSelectSource<P extends string = string>  = __VkfSelect.Source<P>
export type VkfSwitchSource<P extends string = string>  = __VkfSwitch.Source<P>
export type VkfInputNumberSource<P extends string = string>  = __VkfInputNumber.Source<P>
export type VkfRadioSource<P extends string = string>  = __VkfRadio.Source<P>
export type VkfCheckboxSource<P extends string = string>  = __VkfCheckbox.Source<P>
export type VkfUploadSource<P extends string = string>  = __VkfUpload.Source<P>
export type VkfColorPickerSource<P extends string = string>  = __VkfColorPicker.Source<P>
export type VkfCascaderSource<P extends string = string>  = __VkfCascader.Source<P>
export type VkfInputLinkSource<P extends string = string>  = __VkfInputLink.Source<P>
export type VkfSliderSource<P extends string = string>  = __VkfSlider.Source<P>
export type VkfInputTagSource<P extends string = string>  = __VkfInputTag.Source<P>


export interface ComponentSource extends BasicSource {
  templateType: 'Component',
  is: any
}


export type CoreSource<P extends string = string> = VkfInputSource<P> 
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
| VkfInputLinkSource<P>
| VkfSliderSource<P>
| VkfInputTagSource<P>

export type Source<P extends string = string> = CoreSource<P> | ComponentSource

/**
 * @example 
 * ```ts
 * const createIntoUndefined = ({ raw }) => {
 *    const objectFields = ['rules']
 *    const isObjectFields = objectFields.includes(raw.prop)
 *    return (currentData, currentK) => {
 *    )
 *      if (isObjectFields) {
 *       currentData[currentK] = {}
 *      }
 *    }
 * }
 * ```
 */
export type CreateIntoUndefined = Func<
  {
    raw: any,
    data: Record<string, any>,
  },
  IntoUndefined
>