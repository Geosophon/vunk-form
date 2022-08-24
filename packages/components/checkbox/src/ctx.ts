import { PropType } from 'vue'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { CheckboxProps } from '@vunk-form/shared/types/form'
import { checkboxGroupEmits, useCheckboxGroupProps } from 'element-plus'
export const props = {
  ..._VkfFormItemCtx.props,
  ...useCheckboxGroupProps,
  options: {
    type: Array as PropType<CheckboxProps[]>,
    default: () => [],
  },
  type: {
    type: String as PropType<'button'|'default'>,
    default: 'default',
  },
  defaultModelValue: {
    type: Array as PropType<any[]>,
    default: undefined,
  },
  modelValue: {
    type: Array as PropType<(string | number)[]>,
    default: undefined,
  },
}

export const emits = {
  ...checkboxGroupEmits,
}