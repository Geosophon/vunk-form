import { FormItemSlots } from './types'
import { formItemProps, UseTooltipProps  } from 'element-plus'
import type { PropType } from 'vue'
import { bindPropsFactory } from '@vunk/core/shared/utils-vue'
import type { AiConfig } from '@vunk-form/components/ai-provider'

const _props = {
  ...formItemProps,
  labelPosition: {
    type: String as PropType<'left' | 'right' | 'top' | 'start' | 'end'>,
    default: undefined,
  },
  formItemSize: {
    type: String as PropType<'default' | 'small' | 'large'>,
    default: undefined,
  },
  formItemSlots: {
    type: Object as PropType<FormItemSlots>,
    default: undefined,
  },
  elRef: {
    type: Function as PropType<any>,
    required: false,
  },
  inline: {
    type: Boolean,
    default: false,
  },
  readonly: {
    type: Boolean,
    default: undefined,
  },

  formItemTip: {
    type: String,
    default: undefined,
  },
  formItemTipClass: null,

  labelTip: {
    type: String,
    default: undefined,
  },

  information: {
    type: Boolean,
    default: false,
  },

  prop: null,


  defaultModelValue: null,


  labelTipProps: {
    type: Object as PropType<UseTooltipProps>,
    default: () => ({}),
  },

  ai: {
    type: Object as PropType<AiConfig>,
    default: undefined,
  },

  aiOutput: null,

  fullLabel: {
    type: Boolean,
    default: false,
  },
}
Reflect.deleteProperty(_props, 'size')

export const props = _props as Omit<typeof _props, 'size'>

export const createBindProps = bindPropsFactory(props)

