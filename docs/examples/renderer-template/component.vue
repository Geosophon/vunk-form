<script lang="tsx" setup>
import { VkfForm, __VkfForm } from '@vunk-form/components/form'
import TableSelect from './table-select.vue'
import { ref } from 'vue'
import { setData } from '@vunk/core'

const data = ref({
  name: '11',
  modelId: '1',
  
})
const formItems: __VkfForm.FormItem[] = [
  {
    templateType: 'VkfInput',
    prop: 'name',
  },
  {
    templateType: 'Component',
    is: () => <TableSelect
      modelValue={data.value.modelId}
      onUpdate:modelValue={(value: string) => {
        data.value.modelId = value
      }}
    ></TableSelect>,
  },
]

</script>
<template>
  <VkfForm
    :form-items="formItems"
    :data="data"
    @set-data="setData(data, $event)"
  ></VkfForm>
</template>
