
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { Func } from '@vunk/core'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { uploadProps, UploadFile } from 'element-plus'
import { PropType } from 'vue'

export const props = {
  ..._VkfFormItemCtx.props,
  ...uploadProps,
  tip: {
    type: String,
    default: '',
  },
  preview: {
    type: Boolean,
    default: false,
  },
  beforeUpload: {
    type: Function,
    default: undefined,
  },
  onDownload: {
    type: Function as PropType<Func<UploadFile>>,
    default: undefined,
  },
}

export const createBindProps = bindPropsFactory(props)

export const emits = {
  'update:fileList': null,
  'remove': (e: UploadFile) => e,
}

export const createOnEmits = onEmitsFactory(emits)
