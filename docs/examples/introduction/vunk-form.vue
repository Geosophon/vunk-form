<script lang="ts" setup>
import { setData } from '@vunk/core'
import { __VkfForm, VkfForm } from '@vunk/form'
import { ref } from 'vue'
const data = ref({})
const formItems: __VkfForm.FormItem[] = [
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
</script>
<template>
  <p>{{ data }}</p>
    
  <VkfForm
    :label-width="60"
    :data="data"
    :form-items="formItems"
    @set-data="setData(data, $event)"
  ></VkfForm>
</template>
