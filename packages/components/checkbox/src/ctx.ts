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

}

export const emits = {
  ...checkboxGroupEmits,
}