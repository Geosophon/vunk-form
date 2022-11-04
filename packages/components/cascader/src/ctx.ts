import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import type {} from 'element-plus/es/utils'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { cascaderEmits, cascaderProps } from '@vunk-form/shared/element-plus'

export const props = {
  ...cascaderProps,
  ..._VkfFormItemCtx.props,
  optionsUrl: {
    type: String,
    default: '',
  },
  readonly: {
    type: Boolean,
    default: undefined,
  },
}
export const createBindProps = bindPropsFactory(props)


export const emits = {
  ...cascaderEmits,
}
export const createOnEmits = onEmitsFactory(emits)

