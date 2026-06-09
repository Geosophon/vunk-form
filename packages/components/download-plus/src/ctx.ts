import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { FileServiceType } from './types'
import { Status } from './const'
import type { PropType } from 'vue'
export const props = {
  ..._VkfFormItemCtx.props,
  fileId: {
    type: String,
    default: '',
  },

  url: {
    type: String,
    default: undefined,
  },
  /**
   * @description 分片大小
   */
  chunkSize: {
    type: Number,
    default: 1024 * 1024 * 10,
  },

  fileServiceType: {
    type: String as PropType<FileServiceType>,
    default: undefined,
  },

  /**
     * @description 
     * v-model:fileStatus 当前文件状态: wait, doPause, pause, doDownload, downloading, error, done
     */
  fileStatus: {
    type: String as PropType<Status>,
    default: undefined,
  },

}

export const emits = {
  'update:fileStatus': null,
}