<script lang="ts" setup>
import { VkfVarDatetimePicker } from '@vunk-form/components/var-datetime-picker'
import { ref } from 'vue'
import { dayjs } from 'element-plus'
const value = ref('')

const allowedDates = (date: string) => {
  // 之前的日期不可选，只能选择今天及以后的日期
  return dayjs(date).isAfter(dayjs().subtract(1, 'day'))
  
}
</script>
<template>
  <ElButton
    @click="value = '2021-09-01 12:00'"
  >
    change
  </ElButton>
  {{ value }}
  <VkfVarDatetimePicker
    v-model="value"
    :type="'datetime'"
    :allowed-dates="allowedDates"
    :value-format="'YYYY-MM-DD HH:mm'"
  ></VkfVarDatetimePicker>
</template>