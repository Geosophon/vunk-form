<script lang="ts" setup>
import { VkfInputArray } from '@vunk-form/components/input-array'
import { __VkfForm } from '@vunk/form'
import { ref } from 'vue'

const source: __VkfForm.FormItem<any> = {
  templateType: 'VkfCascader',
  placeholder: '请输入',
  prop: undefined,
  options: [
    {
      value: 'option1',
      label: '选项1',
      children: [
        {
          value: 'option1-1',
          label: '选项1-1',
        },
        {
          value: 'option1-2',
          label: '选项1-2',
        },
      ],
    },
    {
      value: 'option2',
      label: '选项2',
    },
  ],
}
const value = ref<any[]>([[]])

</script>
<template>
  <ElForm>
    value | {{ value }}
    <VkfInputArray
      v-model="value"
      :source="source"
      :label="'输入数组'"
      :label-position="'top'"
      :label-actions="true"
    ></VkfInputArray>
  </ElForm>
</template>