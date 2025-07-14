<script lang="ts" setup>
import { VkfInputCollection, __VkfInputCollection } from '@vunk-form/components/input-collection'
import { ref } from 'vue'

type Row = {
  name: string
  age: number
  test?: string
}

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
const columns: __VkfInputCollection.Column<Row>[] = [
  {
    prop: 'name',
    label: 'Name',
    templateType: 'VkfInput',
    align: 'center',
    createTemplateProps ({ row }) {
      return {
        disabled: row.name === 'John',
      }
    },
  },
  {
    prop: 'age',
    label: 'Age',
    templateType: 'VkfInputNumber',
    templateProps (row) {
      return {
        disabled: row.name === 'John',
      }
    },
  },
  {
    prop: 'test',
    label: 'Test',
    templateType: 'VkfInput',
  
  },
]

</script>
<template>
  <p>
    {{ currentData }}
  </p>

  <ElForm>
    <VkfInputCollection
      v-model="currentData"
      :label="'Input Collection'"
      :columns="columns"
    ></VkfInputCollection>
  </ElForm>
</template>