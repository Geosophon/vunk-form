<script lang="ts" setup>
import { VkfRadio } from '@vunk-form/components/radio'
import { VkfForm } from '@vunk-form/components/form'
import { ref } from 'vue'

const data = ref('text')

const options = [
  { value: 'text', label: '文字智能体' },
  { value: 'table', label: '表格智能体' },
  { value: 'image', label: '图片智能体' },
  { value: 'voice', label: '语音智能体' },
  { value: 'digital-human', label: '数字人智能体' },
  { value: 'code', label: '代码智能体' },
]
</script>
<template>
  <VkfForm>
    <VkfRadio
      v-model="data"
      :options="options"
      type="card"
      label="智能体类型"
    />
  </VkfForm>
</template>
