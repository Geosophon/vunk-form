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
    const options = {
      model: props.model,
      prompt: ctx.ai.prompt,
      output: ctx.ai.output,
    } as Parameters<typeof generateText>[0]

    const result = await generateText(options)

    if (ctx.ai.output) {
      return result.output as Record<string, any>
    }

    return {
      [ctx.formItem?.prop]: result.text,
    }
  },

  async generateStream (ctx, callbacks) {
    try {
      const options = {
        model: props.model,
        prompt: ctx.ai.prompt,
        output: ctx.ai.output,
      } as Parameters<typeof streamText>[0]

      const result = streamText(options)

      for await (const text of result.textStream) {
        callbacks.onChunk(text)
      }

      callbacks.onDone?.()
    } catch (error) {
      callbacks.onError?.(error as Error)
    }
  },
}))

initAiContext(client.value)
</script>

<template>
  <slot />
</template>