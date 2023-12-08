<script lang="ts" setup>
import { VkfVarDatetimePicker } from '@vunk-form/components/var-datetime-picker'
import { ref } from 'vue'
import dayjs from 'dayjs'
const value = ref('')

const allowedDates = (date: string) => {
  // 之前的日期不可选，只能选择今天及以后的日期
  return dayjs(date).isAfter(dayjs().subtract(1, 'day'))
  
}
</script>
<template>
  {{  value  }}
  <VkfVarDatetimePicker
    v-model="value"
    :type="'datetime'"
    :allowedDates="allowedDates"
  ></VkfVarDatetimePicker>
</template>