<script lang="ts" setup>
import { VkfTimePicker } from '@vunk-form/components/time-picker'
import { ref } from 'vue'

const value = ref('')

const log = (v: any) => {
  console.log(v)
}
</script>
<template>
  value:  {{ value }}
  <VkfTimePicker 
    v-model="value" 
    @update:modelValue="log"
    :valueFormat="'HH:mm:ss'"
  >
  </VkfTimePicker>
</template>
