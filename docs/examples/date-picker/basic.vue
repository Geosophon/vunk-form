<script lang="ts" setup>
import { VkfDatePicker } from '@vunk-form/components/date-picker'
import { ref } from 'vue'

const value = ref('2022-09-22T00:00:00+08:00')

const log = (v: any) => {
  
  console.log(v)
}
</script>
<template>
  value:  {{ value }}
  <VkfDatePicker 
    v-model="value" 
    @update:modelValue="log"
    :valueFormat="'YYYY-MM-DDTHH:mm:ssZ'"
  >

  </VkfDatePicker>

  <VkfDatePicker 
    type="datetime"
    v-model="value" 
    @update:modelValue="log"
    :valueFormat="'YYYY-MM-DDTHH:mm:ssZ'"
  >

  </VkfDatePicker>
</template>