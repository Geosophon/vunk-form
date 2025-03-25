<script lang="tsx" setup>
import { ref } from 'vue'
import { VkfForm, __VkfForm } from '@vunk-form/components/form'
import { setData } from '@vunk/core'

interface Row {
  type: string
  value: string | number
}
type FormItem = __VkfForm.FormItem<keyof Row>

const formData = ref({} as FormData)
const formItems = ref<FormItem[]>([
  {
    prop: 'type',
    label: '类型',
    templateType: 'VkfRadio',
    options: [
      { label: '文本', value: 'text' },
      { label: '数字', value: 'number' },
    ],
    defaultModelValue: 'text',
    inputEffect (value, context) {
      const { emitSetData, parentProp } = context
      const valueProp = [
        ...parentProp,
        'value',
      ]
      // 重置 value 值
      emitSetData({
        k: valueProp,
        v: undefined,
      })
      
      console.log('inputEffect', value, context)

    },
  },

  {
    prop: 'value',
    label: '值',
    templateType: 'VkfInput',
    templateIf: (data) => data.type === 'text',
  },

  {
    prop: 'value',
    label: '值',
    templateType: 'VkfInputNumber',
    templateIf: (data) => data.type === 'number',
  },

])

</script>
<template>
  <VkfForm 
    :data="formData" 
    :form-items="formItems" 
    @set-data="setData(formData, $event)"
  >
  </VkfForm>
</template>
