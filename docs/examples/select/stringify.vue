<script lang="ts" setup>
import { VkfSelect } from '@vunk-form/components/select'
import { ref } from 'vue'
const multiple = ref(true)
const value = ref('1111')
const options = [
  {
    label: '1111',
    value: '1111',
  },
  {
    label: '2222',
    value: '2222',
  },
  {
    label: '3333',
    value: '3333',
  },
]
</script>
<template>
  <ElButton @click="multiple = !multiple">
    multiple is {{ multiple }}
  </ElButton>
  <p> value: {{ typeof value }} | {{ value }}</p> 

  <div w-500px>
    <VkfSelect 
      v-model="value"
      :options="options"
      :multiple="multiple"
      :stringify="true"
      :collapse-tags="true"
    >
    </VkfSelect>
  </div>
</template>