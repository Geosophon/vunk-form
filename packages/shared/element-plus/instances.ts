import { timePickerDefaultProps,  DatePickType } from 'element-plus'
import { PropType } from 'vue'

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



