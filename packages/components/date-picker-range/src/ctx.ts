import type { PropType } from 'vue'
import { _VkfDatePickerCtx } from '@vunk-form/components/date-picker'
import { pickObject } from '@vunk/core/shared/utils-object'
import { SelectMedia } from './types'

export const props = {
  ...pickObject(
    _VkfDatePickerCtx.props,
    {
      excludes: [
        'modelValue',
        'prop',
      ],
    },
  ),
  type: {
    type: String as PropType<'datetimerange' | 'daterange' | 'monthrange'>,
    default: 'daterange',
  },
  endPlaceholder: {
    type: String,
    default: undefined,
  },
  startPlaceholder: {
    type: String,
    default: undefined,
  },
  startValue: {
    type: String,
    default: '',
  },
  endValue: {
    type: String,
    default: '',
  },
  startProp: {
    type: String,
  },
  endProp: {
    type: String,
  },
  valueFormat: {
    type: String,
    default: 'YYYY-MM-DD',
  },

  selectOptions: {
    type: Array as PropType<SelectMedia[]>,
    default: () => ([]),
  },
}

export const emits = {
  ...pickObject(
    _VkfDatePickerCtx.emits,
    {
      excludes: ['update:modelValue'],
    },
  ),

  'update:startValue': null,
  'update:endValue': null,

}