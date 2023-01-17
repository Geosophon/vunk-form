
<script lang="tsx" setup>
import { ref } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { setData } from '@vunk/core/shared/helper'
import { FormItemRendererSource } from '@vunk-form/shared/types'
interface FormData {
  username: string
  password: string
}
type RendererSource = FormItemRendererSource<keyof FormData>
const formData = ref({} as FormData)
const formItems = ref<RendererSource[]>([
  {
    prop: 'username',
    templateType: 'VkfInput',
    label: '名称',
    rules: {
      required: true,
    },
    formItemSlots: {
      label: () => {
        return <span>名称11</span>
      },
    },
  },
  {
    prop: 'password',
    templateType: 'VkfInput',
    label: '密码',
    templateIf: 'return !!data.username',
  },
])
</script>
<template>
  <VkfForm 
    :data="formData" 
    :formItems="formItems" 
    @setData="setData(formData, $event)"
  >
  </VkfForm>
</template>
