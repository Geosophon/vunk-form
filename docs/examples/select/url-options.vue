<script lang="ts" setup>
import { VkfSelect } from '@vunk-form/components/select'
import { ref } from 'vue'
const base = import.meta.env.BASE_URL
const value = ref('')
const url = ref('')

</script>
<template>
  <ElButton @click="url = base + 'data/selectUrlOptions.json'">
    setUrl
  </ElButton>
  <ElButton @click="url = ''">
    unsetUrl
  </ElButton>
  <p> value:  {{ value }}</p> 
  <p> url: {{ url }} </p>
  <VkfSelect 
    v-model="value"
    :options="[{
      label: 'label1',
      value: 'value1',
    }, {
      label: 'label2',
      value: 'value2',
    }]"
    :options-url="url"
  >
  </VkfSelect>
</template>