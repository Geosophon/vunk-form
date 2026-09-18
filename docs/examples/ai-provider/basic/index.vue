<script lang="ts" setup>
import { createDeepSeek } from '@ai-sdk/deepseek'
import { VkfAiProvider } from '@vunk-form/components/ai-provider'
import Test from './test.vue'

const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY as string | undefined

const deepseek = createDeepSeek({ apiKey })
const model = deepseek('deepseek-v4-flash')
</script>

<template>
  <VkfAiProvider :model="model">
    <Test />
  </VkfAiProvider>
</template>