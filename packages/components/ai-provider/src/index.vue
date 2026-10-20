<script lang="ts" setup>
import { computed, ref, useSlots } from 'vue'
import { generateText, streamText } from 'ai'
import type { LanguageModel } from 'ai'
import { props as dprops } from './ctx'
import { initAiContext, initAiHost } from './use'
import type {
  AiDialogContext,
  AiFormClient,
  AiGenerateContext,
  AiStreamCallbacks,
} from './types'

defineOptions({ name: 'VkfAiProvider' })
const props = defineProps(dprops)
const slots = useSlots()

function createModelClient (model: LanguageModel): AiFormClient {
  return {
    async generate (ctx: AiGenerateContext) {
      const options = {
        model,
        prompt: ctx.ai.prompt,
        output: ctx.ai.output,
        abortSignal: ctx.signal,
      } as Parameters<typeof generateText>[0]

      try {
        const result = await generateText(options)

        if (ctx.ai.output) {
          return result.output as Record<string, any>
        }

        return {
          [ctx.formItem?.prop]: result.text,
        }
      } catch (error) {
        // 取消不是失败：不写回任何值，字段保持现状
        if (ctx.signal?.aborted) return {}
        throw error
      }
    },

    async generateStream (ctx, callbacks) {
      try {
        const options = {
          model,
          prompt: ctx.ai.prompt,
          output: ctx.ai.output,
          abortSignal: ctx.signal,
        } as Parameters<typeof streamText>[0]

        const result = streamText(options)

        for await (const part of result.stream) {
          if (part.type === 'text-delta') {
            callbacks.onChunk(part.text)
          } else if (part.type === 'reasoning-delta') {
            callbacks.onReasoning?.(part.text)
          }
        }

        callbacks.onDone?.()
      } catch (error) {
        // 中止信号会让流以 AbortError 结束，已写回的文本保持原样
        if (ctx.signal?.aborted) return
        callbacks.onError?.(error as Error)
      }
    },
  }
}

/**
 * 每次调用现取，`model` / `client` 被替换后立即生效
 */
const client = computed<AiFormClient | null>(() => {
  if (props.client) return props.client
  if (props.model) return createModelClient(props.model)
  return null
})

const facade: AiFormClient = {
  generate (ctx) {
    const current = client.value
    if (!current) {
      throw new Error('[VkfAiProvider] `model` or `client` is required')
    }
    return current.generate(ctx)
  },
  get generateStream () {
    const current = client.value
    if (!current?.generateStream) return undefined
    return (ctx: AiGenerateContext, callbacks: AiStreamCallbacks) =>
      current.generateStream!(ctx, callbacks)
  },
}

if (client.value) {
  initAiContext(facade)
}

const active = ref<AiDialogContext | null>(null)

const visible = computed(() => !!active.value)

function openDialog (ctx: AiDialogContext) {
  active.value = ctx
}

function closeDialog () {
  active.value = null
}

initAiHost({
  get hasDialog () {
    return !!slots.dialog
  },
  active,
  visible,
  openDialog,
  closeDialog,
})
</script>

<template>
  <slot />

  <slot
    name="dialog"
    :ctx="active"
    :visible="visible"
    :close="closeDialog"
  />
</template>
