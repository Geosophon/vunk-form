import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { inputNumberProps, inputNumberEmits } from 'element-plus'
export const props = {
  ..._VkfFormItemCtx.props,
  ...inputNumberProps,
}
// export const createBindProps = bindPropsFactory(props)

export const emits = {
  ...inputNumberEmits,
}
// export const createOnEmits = onEmitsFactory(emits)
