import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { _VkMonacoEditorCtx } from '@vunk/plus/components/monaco-editor'

export const props = {
  ..._VkfFormItemCtx.props,
  ..._VkMonacoEditorCtx.props,

  readonly: {
    type: Boolean,
    default: undefined,
  },

  height: {
    type: String,
    default: '200px',
  },
}

export const emits = {
  ..._VkMonacoEditorCtx.emits,

}
