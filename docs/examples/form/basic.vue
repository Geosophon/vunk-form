
<script lang="tsx" setup>
import { ref, onMounted } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { setData } from '@vunk/core/shared/helper'
import { FormItemRendererSource } from '@vunk-form/shared/types'
import { ElForm } from 'element-plus'
interface FormData {
  username: string
  password: string
  [s: string]: any
}
type RendererSource = FormItemRendererSource
const formData = ref({} as FormData)
const elFormNode = ref(null as unknown as InstanceType<typeof ElForm>)
const formItems = ref<RendererSource[]>([
  {
    prop: 'username',
    templateType: 'VkfInput',
    label: '名称',
    rules: {
      required: true,
    },
  },

  {
    prop: 'opt',
    templateType: 'VkfInputNumber',
    label: '数字输入',
    step: 5,
  },

  {
    prop: 'switch',
    templateType: 'VkfSwitch',
    label: '开关',
  },
  {
    prop: 'password',
    templateType: 'VkfInput',
    label: '密码',
  },

  {
    templateType: 'VkfSelect',
    prop: 'size',
    options: [
      {
        value: 1,
      },
      {
        value: 2,
      },
    ],
    selectSlots: {
      prefix: () => <div>213</div>,
    },
  },

  {
    templateType: 'VkfDatePicker',
    prop: 'time',
  },

])
onMounted(() => {
  console.log(elFormNode.value)
})
const resetData = () => {
  formData.value = {} as FormData
}
</script>
<template>
  <VkfForm :data="formData" :formItems="formItems" @setData="setData(formData, $event)"
    :elRef="(elForm) => elFormNode = elForm">
    <!-- default slot 中内容会继续渲染  -->
    
    <!-- <ElFormItem>
      <ElButton type="primary">提交</ElButton>
      <ElButton @click="resetData">重置</ElButton>
    </ElFormItem> -->


  </VkfForm>
</template>
