<script lang="ts" setup>
import { VkfInformationCollection, __VkfInformationCollection } from '@vunk-form/components/information-collection'

type Row = {
  name: string
  age: number
}

const modelValue: Row[] = [
  {
    name: '张三',
    age: 18,
  },
  {
    name: '李四',
    age: 20,
  },
  {
    name: '王五',
    age: 22,
  },
]

const columns: __VkfInformationCollection.Column[] = [
  {
    templateType: 'VkfInput',
    label: '姓名',
    prop: 'name',
  },
]

const labelRender = (item: Row) => {
  return item.name
}

const typeRender = (item: Row) => {
  return item.age > 20 ? 'success' : 'warning'
}


</script>
<template>
  <VkfInformationCollection
    :label="'信息收集'"
    :model-value="modelValue"
    :columns="columns"
    :label-render="labelRender"
    :type-render="typeRender"
  ></VkfInformationCollection>
</template>