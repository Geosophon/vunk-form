import { PropType } from 'vue'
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
    default: '结束时间',
  },
  startPlaceholder: {
    type: String,
    default: '开始时间',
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