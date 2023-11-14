
<script lang="tsx" setup>
import { ref } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { setData } from '@vunk/core/shared/helper'
import { AllTemplatesSource } from '@vunk-form/shared/types'
interface FormData {
  username: string
  password: string
  test: string
  age: number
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
    formItemSlots: {
      label: () => {
        return <span>名称11</span>
      },
    },
  },
  {
    prop: 'age',
    templateType: 'VkfInputNumber',
    label: '年龄',
  },

  {
    prop: 'test',
    templateType: 'VkfInput',
    label: '测试',
    templateIf: 'return !!data.username',
  },

  {
    prop: 'password',
    templateType: 'VkfInput',
    label: '密码',
    // templateIf: 'return !!data.username',
  },
])
</script>
<template>
  <VkfForm 
    :size="'large'"
    :data="formData" 
    :formItems="formItems" 
    @setData="setData(formData, $event)"
    :layout="true"
    :colSource="{
      span: 12,
    }"
    :rowSource="{
      gutter: 20,
    }"
  >
    <button>testbtn</button>
  </VkfForm>
</template>
