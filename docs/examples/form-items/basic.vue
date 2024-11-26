<script lang="ts" setup>
import { __VkfForm, VkfForm } from '@vunk/form'
import { computed, onMounted, ref } from 'vue'
import { rTestList } from './api'
import { NormalObject, setData, Media } from '@vunk/core'

const testList = ref<Media[]>([])
const data = ref<NormalObject>({})

const formItems = computed(() => [
  {
    templateType: 'VkfInput',
    label: '名称',
    prop: 'name',
   
  },
  {
    templateType: 'VkfInputNumber',
    label: '年龄',
    prop: 'age',
    span: 12,
  },
  {
    templateType: 'VkfRadio',
    label: '性别',
    prop: 'sex',
    options: [
      { label: '男', value: '1' },
      { label: '女', value: '0' },
    ],
    span: 12,

  },
  {
    templateType: 'VkfSelect',
    label: '企业',
    prop: 'company',
    options: testList.value,
    filterable: true,
  },
] satisfies __VkfForm.FormItem[]) 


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
