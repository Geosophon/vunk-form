import type { Func } from '@vunk/core'

export type DatePickerSlots = {
  default?: Func
  'range-separator'?: Func
}

export const datePickerEmits = {
  'update:modelValue': null,
  'change': null,
  'focus': null,
  'blur': null,
  'calendar-change': null,
  'panel-change': null,
  'visible-change': null,
}