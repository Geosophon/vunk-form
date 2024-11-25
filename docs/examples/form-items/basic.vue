<script lang="ts" setup>
import { __VkfForm, VkfForm } from '@vunk/form'

const formItems: __VkfForm.FormItem[] = [
  {
    templateType: 'VkfInput',
    label: '名称',
    prop: 'name',
  },
  {
    templateType: 'VkfInputNumber',
    label: '年龄',
    prop: 'age',
  },
  {
    templateType: 'VkfRadio',
    label: '性别',
    prop: 'sex',
    options: [
      { label: '男', value: '1' },
      { label: '女', value: '0' },
    ],
    
  },
]


</script>
<template>
  <VkfForm
    :form-items="formItems"
  ></VkfForm>
</template>
