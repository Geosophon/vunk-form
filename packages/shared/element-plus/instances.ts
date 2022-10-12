import { timePickerDefaultProps, ComponentSize, tagProps, useTooltipContentProps, CommonProps, CascaderNode, UPDATE_MODEL_EVENT, CHANGE_EVENT } from 'element-plus'
import { PropType, Component } from 'vue'
import { CircleClose, ArrowDown } from '@element-plus/icons-vue'
import { isValidComponentSize } from '@element-plus/utils'

export const datePickerProps = {
  ...timePickerDefaultProps,
  type: {
    type: String as PropType<'year' | 'month' | 'date' | 'dates' | 'week' | 'datetime' | 'datetimerange' | 'daterange' | 'monthrange'>,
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

export const selectProps = {
  name: String,
  id: String,
  modelValue: {
    type: [Array, String, Number, Boolean, Object],
    default: undefined,
  },
  autocomplete: {
    type: String,
    default: 'off',
  },
  automaticDropdown: Boolean,
  size: {
    type: String as PropType<ComponentSize>,
  },
  effect: {
    type: String as PropType<'light' | 'dark' | string>,
    default: 'light',
  },
  disabled: Boolean,
  clearable: Boolean,
  filterable: Boolean,
  allowCreate: Boolean,
  loading: Boolean,
  popperClass: {
    type: String,
    default: '',
  },
  remote: Boolean,
  loadingText: String,
  noMatchText: String,
  noDataText: String,
  remoteMethod: Function,
  filterMethod: Function,
  multiple: Boolean,
  multipleLimit: {
    type: Number,
    default: 0,
  },
  placeholder: {
    type: String,
  },
  defaultFirstOption: Boolean,
  reserveKeyword: {
    type: Boolean,
    default: true,
  },
  valueKey: {
    type: String,
    default: 'value',
  },
  collapseTags: Boolean,
  collapseTagsTooltip: {
    type: Boolean,
    default: false,
  },
  teleported: useTooltipContentProps.teleported,
  persistent: {
    type: Boolean,
    default: true,
  },
  clearIcon: {
    type: [String, Object] as PropType<string | Component>,
    default: CircleClose,
  },
  fitInputWidth: {
    type: Boolean,
    default: false,
  },
  suffixIcon: {
    type: [String, Object] as PropType<string | Component>,
    default: ArrowDown,
  },
  // eslint-disable-next-line vue/require-prop-types
  tagType: { ...tagProps.type, default: 'info' },
}
export const selectEmits = {
  'update:modelValue': null,
  'change': null,
  'remove-tag': null,
  'clear': null,
  'visible-change': null,
  'focus': null,
  'blur': null,
}


export const colorPickerProps = {
  modelValue: String,
  id: String,
  showAlpha: Boolean,
  colorFormat: String,
  disabled: Boolean,
  size: {
    type: String as PropType<ComponentSize>,
    validator: isValidComponentSize,
  },
  popperClass: String,
  label: {
    type: String,
    default: undefined,
  },
  tabindex: {
    type: [String, Number],
    default: 0,
  },
  predefine: Array,
  validateEvent: {
    type: Boolean,
    default: true,
  },
}

export const colorPickerEmits = {
  change: null,
  'active-change': null,
  'update:modelValue': null,
}


export const cascaderProps = {
  ...CommonProps,
  size: {
    type: String as PropType<ComponentSize>,
    validator: isValidComponentSize,
  },
  placeholder: {
    type: String,
  },
  disabled: Boolean,
  clearable: Boolean,
  filterable: Boolean,
  filterMethod: {
    type: Function as PropType<
      (node: CascaderNode, keyword: string) => boolean
    >,
    default: (node: CascaderNode, keyword: string) =>
      node.text.includes(keyword),
  },
  separator: {
    type: String,
    default: ' / ',
  },
  showAllLevels: {
    type: Boolean,
    default: true,
  },
  collapseTags: Boolean,
  collapseTagsTooltip: {
    type: Boolean,
    default: false,
  },
  debounce: {
    type: Number,
    default: 300,
  },
  beforeFilter: {
    type: Function as PropType<(value: string) => boolean | Promise<any>>,
    default: () => true,
  },
  popperClass: {
    type: String,
    default: '',
  },
  teleported: useTooltipContentProps.teleported,

  tagType: { ...tagProps.type, default: 'info' },
  validateEvent: {
    type: Boolean,
    default: true,
  },
}
export const cascaderEmits = {
  [UPDATE_MODEL_EVENT]: null,
  [CHANGE_EVENT]: null,
  'focus': null,
  'blur': null,
  'visible-change': null,
  'expand-change': null,
  'remove-tag': null,
}
