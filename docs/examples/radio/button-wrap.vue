<script lang="ts" setup>
import { VkfRadio } from '@vunk-form/components/radio'
import { VkfForm } from '@vunk-form/components/form'
import { ref } from 'vue'

const data = ref('week')

const options = [
  { value: 'day', label: '按天' },
  { value: 'week', label: '按周' },
  { value: 'month', label: '按月' },
  { value: 'quarter', label: '按季度' },
  { value: 'half-year', label: '按半年' },
  { value: 'year', label: '按年' },
  { value: 'custom', label: '自定义区间' },
]
</script>
<template>
  <VkfForm>
    <VkfRadio
      v-model="data"
      :options="options"
      type="button"
      label="统计粒度"
    />
  </VkfForm>
</template>
