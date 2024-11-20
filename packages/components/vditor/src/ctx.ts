import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { _VkVditorCtx } from '@vunk/plus/components/vditor'

export const props = {
  ..._VkfFormItemCtx.props,
  ..._VkVditorCtx.props,
  readonly: {
    type: Boolean,
    default: undefined,
  },
}

export const emits = {
  ..._VkVditorCtx.emits,

}


