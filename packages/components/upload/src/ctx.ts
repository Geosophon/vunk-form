
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { uploadProps, UploadFile } from 'element-plus'

export const props = {
  ..._VkfFormItemCtx.props,
  ...uploadProps,
  tip: {
    type: String,
    default: '',
  },
  preview: {
    type: String,
    default: '',
  },

}

export const emits = {
  'update:fileList': null,
  'remove': (e: UploadFile) => e,
}