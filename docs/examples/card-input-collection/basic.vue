<script lang="tsx" setup>
import { VkfCardInputCollection, __VkfCardInputCollection } from '@vunk-form/components/card-input-collection'
import { __VkfForm, VkfForm } from '@vunk/form'
import { ref } from 'vue'
const value = ref([{}])

type Row = {
  question: string
  answer: string
}

type InputCol = __VkfCardInputCollection.Column<Row, __VkfForm.FormItem>

const columns: InputCol[] = [
  {
    templateType: 'VkfInput',
    prop: 'question',
    label: '问题',
  }, 
  {
    templateType: 'VkfInput',
    prop: 'answer',
    label: '答案',
  },
]

</script>
<template>
  <VkfForm>
    <VkfCardInputCollection
      v-model="value"
      :label="''"
      :columns="columns"
      :top-splicable="false"
      :keep-last="true"
    ></VkfCardInputCollection>
  </VkfForm>
</template>