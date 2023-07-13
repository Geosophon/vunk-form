
<script lang="tsx" setup>
import { ref } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { setData } from '@vunk/core/shared/helper'
import { AllTemplatesSource } from '@vunk-form/shared/types'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import { ElConfigProvider } from 'element-plus'
interface FormData {
  username: string
  password: string
}
type RendererSource = AllTemplatesSource<keyof FormData>
const formData = ref({} as FormData)
const formItems = ref<RendererSource[]>([
  {
    prop: 'username',
    templateType: 'VkfInput',
    label: '名称',
    rules: {
      required: true,
    },
    labelPosition: 'right',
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
  <ElConfigProvider :locale="zhCn">

  <VkfForm 
    :labelPosition="'top'"
    :data="formData" 
    :formItems="formItems" 
    @setData="setData(formData, $event)"
  >
  </VkfForm>

  <VkfForm 
    :data="formData" 
    :formItems="formItems" 
    @setData="setData(formData, $event)"
  >
  </VkfForm>
</ElConfigProvider>
</template>
