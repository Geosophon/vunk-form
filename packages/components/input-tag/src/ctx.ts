import { inputTagEmits, inputTagProps } from 'element-plus'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import type {} from 'element-plus/es/utils'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import type { PropType } from 'vue'
import { AnyFunc } from '@vunk/shared'

export const props = {
  ...inputTagProps,
  ..._VkfFormItemCtx.props,
  inputTagSlots: {
    type: Object as PropType<Record<string, AnyFunc>>,
    default: undefined,
  },
}

export const createBindProps = bindPropsFactory(props)

export const emits = {
  ...inputTagEmits,
}

export const createOnEmits = onEmitsFactory(emits)
