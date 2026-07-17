<script lang="tsx" setup>
import { VkfCardInputCollection, __VkfCardInputCollection } from '@vunk-form/components/card-input-collection'
import { __VkfForm, VkfForm } from '@vunk/form'
import { h, ref } from 'vue'
import LayerReadyButton from './layer-ready-button.vue'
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
      :label="'问题列表'"
      :columns="columns"
      :keep-last="true"
      :label-actions="true"
      :label-position="'top'"
      :slots="{
        labelActions: () => 1231,
        footerActions: ({ index }) => h(LayerReadyButton, {
          prop: [index, 'ready'],
        }),
      }"
    >
    </VkfCardInputCollection>

    {{ value }}
  </VkfForm>
</template>