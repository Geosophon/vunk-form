import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { FileInfo, FileServiceType } from './types'
import { PropType } from 'vue'
import { Status } from './const'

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

  fileServiceType: {
    type: String as PropType<FileServiceType>,
    default: undefined,
  },

  file: {
    type: Object as PropType<File>,
    default: undefined,
  },

  fileStatus: {
    type: String as PropType<Status>,
    default: undefined,
  },

}

export const emits = {
  'update:file': null,
  'update:fileStatus': null,
  success: (file: FileInfo) => file,
}
