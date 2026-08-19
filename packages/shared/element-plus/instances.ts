import { timePickerDefaultProps,  DatePickType } from 'element-plus'
import type { PropType } from 'vue'

export const datePickerProps = {
  ...timePickerDefaultProps,
  type: {
    type: String as PropType<DatePickType>,
    default: 'date',
  },
}

export const datePickerEmits = {
  'update:modelValue': null,
  'change': null,
  'focus': null,
  'blur': null,
  'calendar-change': null,
  'panel-change': null,
  'visible-change': null,
  'keydown': null,
}

export const timePickerProps = {
  ...timePickerDefaultProps,
}

export const timePickerEmits = {
  'update:modelValue': null,
  'change': null,
  'focus': null,
  'blur': null,
  'visible-change': null,
  'keydown': null,
}
