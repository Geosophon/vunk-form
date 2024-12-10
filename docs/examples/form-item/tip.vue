<script lang="ts" setup>
import { computed, ref } from 'vue'
import { __VkfForm, VkfForm } from '@vunk/form'
import { setData } from '@vunk/core'

type FormItem = __VkfForm.FormItem
const data = ref({})
const formItems = computed(() => [

  {
    templateType: 'VkfInput',
    prop: 'username',
    label: '名称',
    required: true,
    rules: [
      {
        pattern: /^[a-zA-Z0-9_-]{4,16}$/,
        message: '用户名必须是4-16位字母、数字、下划线、减号',
      },
      {
        required: true,
      },
    ],
    formItemTipClass: 'font-size-12px message-tip',
    formItemTip: 'Tip: This is a tip',
  },

  {
    templateType: 'VkfInput',
    prop: 'password',
    label: '密码',
    required: true,
  },
    
] as FormItem[])

</script>
<template>
  <VkfForm
    :data="data"
    :form-items="formItems"
    @set-data="setData(data, $event)"
  ></VkfForm>
</template>
<style>
/* 如果你想在表单验证失败时为 tip 染色 */
.el-form-item.is-error .message-tip { 
  color: var(--el-color-danger);
}
</style>