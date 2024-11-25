import { __VkfForm } from '@vunk/form'

export const phoneFormItems: __VkfForm.FormItem[] = [
  {
    label: '手机号',
    prop: 'phone',
    required: true,
    templateType: 'VkfInput',
  },
  {
    label: '验证码',
    prop: 'code',
    templateType: 'VkfInput',
  },
]
