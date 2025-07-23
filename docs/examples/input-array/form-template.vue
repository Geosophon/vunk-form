<script lang="ts" setup>
import { __VkfForm, VkfForm } from '@vunk-form/components/form'
import { VkfInputArrayFormTemplate, __VkfInputArray } from '@vunk-form/components/input-array'
import { setData } from '@vunk/core'
import { reactive } from 'vue'

type FormItem = __VkfForm.FormItem | __VkfInputArray.Source

const formItems: FormItem[] = [
  {
    templateType: 'VkfInput',
    prop: 'input',
    label: '输入',
  },
  {
    templateType: 'VkfInputArray',
    prop: 'inputArray',
    label: '输入数组',
    source: {
      templateType: 'VkfInput',
      placeholder: '请输入',
      label: '数组项',
      required: true,
    },
  },
]

const data = reactive({
  input: '这是一个输入',
  inputArray: [
    '这是一个输入数组',
    '这是第二个输入数组',
  ],
})

</script>
<template>
  {{ data }}

  <VkfForm
    :data="data"
    :form-items="formItems"
    @set-data="setData(data, $event)"
  > 
    <template #rendererTemplate>
      <VkfInputArrayFormTemplate></VkfInputArrayFormTemplate>
    </template>
  </VkfForm>
</template>
