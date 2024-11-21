<script lang="ts" setup>
import { setData } from '@vunk/core'
import { __VkfForm, VkfForm } from '@vunk/form'
import { computed, ref } from 'vue'
const data = ref({
  type: 'username',
})
const userFormItems: __VkfForm.FormItem[] = [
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

const emailFormItems: __VkfForm.FormItem[] = [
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

const phoneFormItems: __VkfForm.FormItem[] = [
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

const formMap = {
  username: userFormItems,
  email: emailFormItems,
  phone: phoneFormItems,
} as Record<string, __VkfForm.FormItem[]>

const formItems = computed(() => [
  {
    prop: 'type',
    label: '登录方式',
    templateType: 'VkfRadio',
    options: [
      { label: '用户名', value: 'username' },
      { label: '邮箱', value: 'email' },
      { label: '手机号', value: 'phone' },
    ],
  },
  ...formMap[data.value.type] ?? [],
] satisfies __VkfForm.FormItem[]) 

</script>
<template>
  <p>{{ data }}</p>
    
  <VkfForm
    :label-width="120"
    :data="data"
    :form-items="formItems"
    @set-data="setData(data, $event)"
  ></VkfForm>
</template>
