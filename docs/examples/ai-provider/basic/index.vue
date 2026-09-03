<script lang="ts" setup>
import { generateText, Output } from 'ai'
import { createDeepSeek } from '@ai-sdk/deepseek'
import { z } from 'zod'
import {
  VkfAiProvider,
  __VkfAiProvider,
} from '@vunk-form/components/ai-provider'
import Test from './test.vue'
const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY as string | undefined

const client: __VkfAiProvider.AiFormClient = {
  async generate (ctx) {
    if (!apiKey) {
      throw new Error('missing VITE_DEEPSEEK_API_KEY')
    }

    const deepseek = createDeepSeek({ apiKey })
    const { output } = await generateText({
      model: deepseek('deepseek-v4-flash'),
      output: Output.object({
        schema: z.object({
          [ctx.prop]: z.unknown(),
        }),
      }),
      prompt: `请为表单字段「${ctx.label ?? ctx.prop}」生成一个合理的值。`,
    })

    return output as Record<string, any>
  },
}
</script>

<template>
  <VkfAiProvider :client="client">
    <Test />
  </VkfAiProvider>
</template>