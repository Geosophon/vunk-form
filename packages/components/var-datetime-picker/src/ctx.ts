import type { PropType } from 'vue'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { DatePickType } from 'element-plus'

export const props = {
  ..._VkfFormItemCtx.props,
  modelValue: null,
  readonly: Boolean,

  type: {
    type: String as PropType<
      Exclude<DatePickType, 'datetimerange'>
    >,
    default: 'month',
  },
  
  // allowed-dates
  allowedDates: {
    type: Function as PropType<(date: string) => boolean>,
    default: undefined,
  },

  useSeconds: Boolean,

  valueFormat: {
    type: String,
    default: 'YYYY-MM-DD HH:mm',
  },
}

export const emits = {
  'update:modelValue': null,
}