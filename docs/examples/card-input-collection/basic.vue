<script lang="ts" setup>
import { VkfCardInputCollection } from '@vunk-form/components/card-input-collection'
import { __VkfForm, VkfForm } from '@vunk/form'
import { ref } from 'vue'
const value = ref([{}])
const formItems: __VkfForm.FormItem[] = [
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
      :label="'问答'"
      :form-items="formItems"
    ></VkfCardInputCollection>
  </VkfForm>
</template>