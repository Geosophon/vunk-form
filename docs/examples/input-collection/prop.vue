<script lang="ts" setup>
import { VkfInputCollection, __VkfInputCollection } from '@vunk-form/components/input-collection'
import { ElButton, ElForm, ElMessage } from 'element-plus'
import { reactive, ref } from 'vue'

type Row = {
  name: string
  age: number
}

const elFormRef = ref<InstanceType<typeof ElForm>>()

const data = reactive({
  users: [
    {
      name: 'John',
      age: 18,
    },
    {
      name: 'Doe',
      age: 20,
    },
  ],
})
const columns: __VkfInputCollection.Column<Row>[] = [
  {
    prop: 'name',
    label: 'Name',
    templateType: 'VkfInput',
    align: 'center',
    templateProps: {
      required: true,
    },
  },
  {
    prop: 'age',
    label: 'Age',
    templateType: 'VkfInputNumber',
  },
]

const handleSubmit = () => {
  elFormRef.value?.validate().then(() => {
    ElMessage.success('Validation passed')
  }).catch(() => {
    ElMessage.error('Validation failed')
  })
}

</script>
<template>
  <p>
    <ElButton
    
      @click="handleSubmit"
    >
      提交
    </ElButton>  
  </p>
  <p>
    {{ data }}
  </p>

  <ElForm ref="elFormRef" :model="data">
    <VkfInputCollection
      v-model="data.users"
      :label-position="'top'"
      :label="'Input Collection'"
      :columns="columns"
      :prop="'users'"
      :label-actions="true"
      :slots="{
        labelActions: () => 131
      }"
    ></VkfInputCollection>
  </ElForm>
</template>