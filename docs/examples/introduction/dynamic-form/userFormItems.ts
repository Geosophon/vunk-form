import { __VkfForm } from '@vunk/form'

export const userFormItems: __VkfForm.FormItem[] = [
  {
    label: '用户',
    prop: 'username',
    required: true,
    templateType: 'VkfInput',
  },
  {
    label: '密码',
    prop: 'password',
    templateType: 'VkfInput',
  },
]