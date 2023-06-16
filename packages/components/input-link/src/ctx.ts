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
  uploadUrl: {
    type: String,
    default: 'https://pan.baidu.com/disk/main#/index?category=all',
  },

  placeholder: {
    type: String,
    default: '上传文件后, 将文件下载地址粘贴到此处',
  },
  readonly: {
    type: Boolean,
    default: undefined,
  },
}

export const emits = {
  ..._VkfInputCtx.emits,  
}