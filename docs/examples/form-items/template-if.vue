<script lang="ts" setup>
import { setData } from '@vunk/core'
import { __VkfForm, VkfForm } from '@vunk/form'
import { ref } from 'vue'

interface Row {
  like: boolean
  reason: string
  degree: number
}
type FormItem = __VkfForm.FormItem<keyof Row>

const formdata = ref({} as Row)
const formItems: FormItem[] = [
  {
    templateType: 'VkfSwitch',
    label: '是否喜欢',
    prop: 'like',
  },
  {
    templateType: 'VkfInput',
    prop: 'reason',
    label: '原因',
    templateIf: (data) => data?.like,
  },
  {
    label: '程度',
    prop: 'degree',
    templateType: 'VkfSlider',
    min: 0,
    max: 100,
    templateIf: 'return data?.like',
  },
]


</script>
<template>
  <VkfForm
    :data="formdata"
    :form-items="formItems"
    @set-data="setData(formdata, $event)"
  ></VkfForm>
</template>
