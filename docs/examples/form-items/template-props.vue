<script lang="ts" setup>
import { __VkfForm, VkfForm } from '@vunk/form'
import { onMounted, ref } from 'vue'
import { rTestList } from './api'
import { NormalObject, setData, Media } from '@vunk/core'

type Row = {
  company: string
}
const testList = ref<Media[]>([])
const data = ref<NormalObject>({})

const formItems:__VkfForm.FormItem<keyof Row>[] = [
  {
    templateType: 'VkfSelect',
    prop: 'company',
    filterable: true,
    templateProps (e: Row) {
      const item = testList.value.find(item => item.value === e.company)
      return {
        // 修改 label
        label: item?.label,
        // 响应式数据
        options: testList.value,
      }
    },
  },
]



onMounted(async () => {
  const list = await rTestList()
  testList.value = list
})



</script>
<template>
  <VkfForm
    :form-items="formItems"
    :layout="true"
    :data="data"
    @set-data="setData(data, $event)"
  ></VkfForm>
</template>
