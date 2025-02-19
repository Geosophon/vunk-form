<script lang="ts" setup>
import { VkfInputCollection, __VkfInputCollection } from '@vunk-form/components/input-collection'
import { ElButton, ElForm } from 'element-plus'
import { Ref, ref } from 'vue'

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
    expandVisible: true, 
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
    expandVisible: true, 
  },
  {
    prop: 'test',
    label: 'Test',
    templateType: 'VkfInput',
    hidden: true,
    expandVisible: true, 
    templateProps: {
      required: true,
    },
  
  },
]

const formRef = ref() as Ref<InstanceType<typeof ElForm>>


const testValidate = () => {
  console.log('validate', formRef.value)
  formRef.value.validate((valid) => {
    if (valid) {
      console.log('success')
    } else {
      console.log('error')
    }
  })
}
</script>
<template>
  <p>
    {{ currentData }}
  </p>

  <ElForm
    ref="formRef" :model="currentData" :label-width="'auto'"
    :label-position="'top'"
  >
    <VkfInputCollection
      v-model="currentData"
      :label="'Input Collection'"
      :columns="columns"
    ></VkfInputCollection>
  </ElForm>

  <ElButton @click="testValidate">
    Validate
  </ElButton>
</template>