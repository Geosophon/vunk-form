import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { FileInfo, FileServiceType } from './types'
import type { PropType } from 'vue'
import { Status } from './const'

export const props = {
  ..._VkfFormItemCtx.props,

  /**
   * @description 分片大小
   */
  chunkSize: {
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

  /**
   * @description 上传文件类型
   */
  accept: {
    type: String,
    default: '',
  },

  fileServiceType: {
    type: String as PropType<FileServiceType>,
    default: undefined,
  },

  /**
   * @description v-model:file 文件对象
   */
  file: {
    type: Object as PropType<File>,
    default: undefined,
  },

  /**
   * @description 
   * v-model:fileStatus 当前文件状态: wait, doPause, pause, doUpload, uploading, error, done
   */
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
