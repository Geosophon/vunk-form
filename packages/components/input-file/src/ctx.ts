import type { PropType } from 'vue'
import { uploadProps } from 'element-plus'

export const props = {
  modelValue: {
    type: [Object, Array] as PropType<File | File[] | undefined>,
    default: undefined,
  },
  multiple: {
    type: Boolean,
    default: false,
  },
  accept: uploadProps.accept,
  disabled: uploadProps.disabled,
  limit: uploadProps.limit,
  listType: uploadProps.listType,
  tip: {
    type: String,
    default: '',
  },
  // 复用 upload 的其他展示相关属性
  showFileList: uploadProps.showFileList,
  drag: uploadProps.drag,

  slots: null,
}

export const emits = {
  'update:modelValue': null,
}
