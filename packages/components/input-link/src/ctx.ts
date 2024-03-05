import { _VkfInputCtx } from '@vunk-form/components/input'

export const props = {
  ..._VkfInputCtx.props,
  type: {
    type: String,
    default: 'textarea',
  },
  rows: {
    type: Number,
    default: 4,
  },

  
  label: {
    type: String,
    default: '回填地址',
  },

  placeholder: {
    type: String,
    default: '上传文件后, 将文件下载地址粘贴到此处',
  },
  readonly: {
    type: Boolean,
    default: undefined,
  },

  /**
   * @deprecated 请使用 referenceUrl
   */
  uploadUrl: {
    type: String,
    default: 'https://pan.baidu.com/disk/main#/index?category=all',
  },

  /**
   * 参考地址
   */
  referenceUrl: {
    type: String,
    default: 'https://pan.baidu.com/disk/main#/index?category=all',
  },

  /**
   * 仅展示参考地址
   */
  referenceOnly: {
    type: Boolean,
    default: false,
  },

  /**
   * @description 参考地址的 label
   */
  referenceLabel: {
    type: String,
    default: '参考地址',
  },

  modelValue: {
    type: String,
    default: '',
  },

}

export const emits = {
  ..._VkfInputCtx.emits,  
}