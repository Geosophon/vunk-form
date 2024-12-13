<script lang="tsx" setup>
import { ref } from 'vue'
import { VkfForm, __VkfForm } from '@vunk-form/components/form'
import { setData, SetDataEvent } from '@vunk/core'

interface Row {
  username: string
  password: string
}
type FormItem = __VkfForm.FormItem<keyof Row>

const formData = ref({} as FormData)
const formItems = ref<FormItem[]>([
  {
    prop: 'username',
    templateType: 'VkfInput',
    label: '名称',
  },

  {
    prop: 'password',
    templateType: 'VkfInput',
    label: '密码',
  },
])
const handleSetData = (data: SetDataEvent) => {
  console.log(data) // { k: xxx, v: xxx }
  setData(formData.value, data)
}
</script>
<template>
  <VkfForm 
    :data="formData" 
    :form-items="formItems" 
    @set-data="handleSetData"
  >
  </VkfForm>
</template>
