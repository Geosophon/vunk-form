import { inputProps, inputNumberProps, inputNumberEmits, inputEmits, formItemProps, formProps, formEmits, switchProps, switchEmits, radioGroupProps, radioGroupEmits, checkboxGroupEmits, uploadProps, buttonProps, buttonEmits, checkboxGroupProps, colorPickerProps, colorPickerEmits,
  cascaderEmits, cascaderProps, sliderProps, sliderEmits,
  inputTagProps,
  inputTagEmits,
  tagProps,
  tagEmits,
  selectProps,
  selectEmits,
  collapseItemProps,
} from 'element-plus'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { datePickerProps, datePickerEmits, timePickerProps, timePickerEmits } from './instances'


export const createInputBindProps = bindPropsFactory(inputProps)
export const createInputOnEmits = onEmitsFactory(inputEmits)

export const createFormBindProps = bindPropsFactory(formProps)
export const createFormOnEmits = onEmitsFactory(formEmits)

export const createFormItemBindProps = bindPropsFactory(formItemProps)

export const createSwitchBindProps = bindPropsFactory(switchProps)
export const createSwitchOnEmits = onEmitsFactory(switchEmits)


export const createSelectBindProps = bindPropsFactory(selectProps)
export const createSelectOnEmits = onEmitsFactory(selectEmits)

export const createDatePickerBindProps = bindPropsFactory(datePickerProps)
export const createDatePickerOnEmits = onEmitsFactory(datePickerEmits)

export const createTimePickerBindProps = bindPropsFactory(timePickerProps)
export const createTimePickerOnEmits = onEmitsFactory(timePickerEmits)

export const createInputNumberBindProps = bindPropsFactory(inputNumberProps)
export const createInputNumberOnEmits = onEmitsFactory(inputNumberEmits)


export const createRadioGroupBindProps = bindPropsFactory(radioGroupProps)
export const createRadioGroupOnEmits = onEmitsFactory(radioGroupEmits)

// export const createRadioBindProps = bindPropsFactory(radioProps)
// export const createRadioOnEmits = onEmitsFactory(radioEmits)

export const createCheckboxGroupBindProps = bindPropsFactory(checkboxGroupProps)
export const createCheckboxGroupOnEmits = onEmitsFactory(checkboxGroupEmits)

export const createUploadBindProps = bindPropsFactory(uploadProps)

export const createColorPickerBindProps = bindPropsFactory(colorPickerProps)
export const createColorPickerOnEmits = onEmitsFactory(colorPickerEmits)


export const createButtonBindProps = bindPropsFactory(buttonProps)
export const createButtonOnEmits = onEmitsFactory(buttonEmits)

// cascader
export const createCascaderBindProps = bindPropsFactory(cascaderProps)
export const createCascaderOnEmits = onEmitsFactory(cascaderEmits)

// slider
export const createSliderBindProps = bindPropsFactory(sliderProps)
export const createSliderOnEmits = onEmitsFactory(sliderEmits)


// input tag
export const createInputTagBindProps = bindPropsFactory(inputTagProps)
export const createInputTagOnEmits = onEmitsFactory(inputTagEmits)

// tag

export const createTagBindProps = bindPropsFactory(tagProps)
export const createTagOnEmits = onEmitsFactory(tagEmits)




// collapse item
export const createCollapseItemBindProps = bindPropsFactory(collapseItemProps)