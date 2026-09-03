<script lang="ts" setup>
import { computed } from 'vue'
import { generateText, streamText } from 'ai'
import { props as dprops } from './ctx'
import { initAiContext } from './use'
import type { AiFormClient, AiGenerateContext } from './types'

defineOptions({ name: 'VkfAiProvider' })
const props = defineProps(dprops)

const client = computed<AiFormClient>(() => ({
  async generate (ctx: AiGenerateContext) {
    const { text } = await generateText({
      model: props.model,
      prompt: genPrompt(ctx),
    })

    return {
      [ctx.prop]: text,
    }
  },

  async generateStream (ctx, callbacks) {
    try {
      const result = streamText({
        model: props.model,
        prompt: genPrompt(ctx, true),
      })

      for await (const text of result.textStream) {
        callbacks.onChunk(text)
      }

      callbacks.onDone?.()
    } catch (error) {
      callbacks.onError?.(error as Error)
    }
  },
}))

function genPrompt (ctx: AiGenerateContext, isStream = false) {
  const label = ctx.label ?? ctx.prop
  if (isStream) {
    return `请为表单字段「${label}」生成一段详细的文本内容，长度 200 字左右。`
  }
  return `请为表单字段「${label}」生成一个合理的值，只输出值本身。`
}

initAiContext(client.value)
</script>

<template>
  <slot />
</template>