import type { PropType } from 'vue'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { CheckboxProps } from '@vunk-form/shared/types/form'
import { checkboxGroupEmits, checkboxGroupProps } from 'element-plus'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'

export const props = {
  ..._VkfFormItemCtx.props,
  ...checkboxGroupProps,
  options: {
    type: Array as PropType<CheckboxProps[]>,
    default: () => [],
  },
  type: {
    type: String as PropType<'button'|'checkbox'>,
    default: 'checkbox',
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

export const createBindProps = bindPropsFactory(props)

export const emits = {
  ...checkboxGroupEmits,
}

export const createOnEmits = onEmitsFactory(emits)
