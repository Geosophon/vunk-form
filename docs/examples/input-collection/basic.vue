<script lang="ts" setup>
import { VkfInputCollection, __VkfInputCollection } from '@vunk-form/components/input-collection'
import { ref } from 'vue'

const currentData = ref([
  {
    name: 'John',
    age: 18,
  },
  {
    name: 'Doe',
    age: 20,
  },
])
const columns: __VkfInputCollection.Column[] = [
  {
    prop: 'name',
    label: 'Name',
    templateType: 'VkfInput',
    align: 'center',
  },
  {
    prop: 'age',
    label: 'Age',
    templateType: 'VkfInputNumber',
  },
]

</script>
<template>
  <ElForm>
    <VkfInputCollection
      v-model="currentData"
      :label="'Input Collection'"
      :columns="columns"
    ></VkfInputCollection>
  </ElForm>
</template>