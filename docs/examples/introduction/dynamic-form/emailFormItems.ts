import { __VkfForm } from '@vunk/form'

export const emailFormItems: __VkfForm.FormItem[] = [
  {
    label: '邮箱',
    prop: 'email',
    required: true,
    templateType: 'VkfInput',
  },
  {
    label: '密码',
    prop: 'password',
    templateType: 'VkfInput',
  },
]