import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { FileInfo } from './types'

export const props = {
  ..._VkfFormItemCtx.props,
  size: {
    type: Number,
    default: (1024 / (16 * 16)) * 1024 * 1024,
  },
  
  /**
   * 上传目录
   */
  dictId: {
    type: String,
    default: '',
  },

  url: {
    type: String,
    default: '',
  },

  accept: {
    type: String,
    default: '',
  },
}

export const emits = {
  success: (file: FileInfo) => file,
}
