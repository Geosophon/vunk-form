<script lang="ts" setup>
import { VkfSelect } from '@vunk-form/components/select'
import { ref } from 'vue'
const multiple = ref(false)
const value = ref('')
const options = [
  {
    value: '1',
  },
  {
    value: '2',
  },
]
</script>
<template>
  <ElButton @click="multiple = !multiple"> multiple is {{ multiple }} </ElButton>
  <p> value: {{ typeof value }} | {{ value }}</p> 
  <VkfSelect 
    v-model="value"
    :options="options"
    :multiple="multiple"
  >
  </VkfSelect>
</template>