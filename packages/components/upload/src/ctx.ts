
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { Func } from '@vunk/core'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { uploadProps, UploadFile } from 'element-plus'
import type { PropType } from 'vue'
import { OnExceed } from './types'

export const props = {
  ..._VkfFormItemCtx.props,
  ...uploadProps,
  tip: {
    type: String,
    default: '',
  },
  preview: null,
  previewLabel: {
    type: String,
    default: undefined,
  },
  beforeUpload: {
    type: Function,
    default: undefined,
  },
  onDownload: {
    type: Function as PropType<Func<UploadFile>>,
    default: undefined,
  },

 

  onExceed: {
    type: Function as PropType<OnExceed>,
    default: undefined,
  },

  /**
   * @description 达到limit后是否允许继续添加文件， 默认采用清空+添加的方式重新添加文件，你可以通过 onExceed 自定义行为
   */
  exceedable: {
    type: Boolean,
    default: false,
  },

  /**
   * @description 是否开启超出覆盖文件的确认框
   */
  confirmExceed: {
    type: Boolean,
    default: false,
  },


  /**
   * @description 同 el-upload 的 slots
   */
  slots: null,

}

export const createBindProps = bindPropsFactory(props)

export const emits = {
  'update:fileList': null,
  'remove': (e: UploadFile) => e,
}

export const createOnEmits = onEmitsFactory(emits)
