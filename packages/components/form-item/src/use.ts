import { computed, ref } from 'vue'
import {
  useAi,
  type AiConfig,
  type AiGenerateContext,
} from '@vunk-form/components/ai-provider'
import { useRendererData } from '@vunk-form/composables'
import { useAiSchema } from '@vunk-form/components/form-item-renderer'

export function useAiGenerate (props: {
  ai?: AiConfig
  aiOutput?: any
  prop?: any
  label?: string
}) {
  const aiClient = useAi()
  const { data, getDataValue, emitSetData } = useRendererData()
  const aiSchema = useAiSchema()

  const generating = ref(false)

  const formItem = computed(() => {
    return aiSchema?.find(item => String(item.prop) === String(props.prop))
  })

  const hasAi = computed(() => {
    return !!aiClient
      && (
        typeof props.ai === 'object'
        && props.ai !== null
        && props.ai.enable !== false
      )
  })

  function resolveConfig (): AiConfig {
    const aiConfig = typeof props.ai === 'object' && props.ai !== null
      ? props.ai
      : {}

    const label = props.label ?? props.prop
    const defaultPrompt = `请为表单字段「${label}」生成一个合理的值，只输出值本身。`

    return {
      ...aiConfig,
      prompt: aiConfig.prompt ?? defaultPrompt,
      output: aiConfig.output ?? props.aiOutput,
    }
  }

  async function handleGenerate () {
    if (!aiClient || generating.value || props.prop == null) return

    const ctx: AiGenerateContext = {
      data: data?.value,
      getDataValue,
      emitSetData,
      client: aiClient,
      formItem: formItem.value,
      ai: resolveConfig(),
    }

    generating.value = true
    try {
      if (ctx.ai.stream && aiClient.generateStream) {
        let text = ''
        await aiClient.generateStream(ctx, {
          onChunk (chunk) {
            text += chunk
            emitSetData?.({ k: props.prop, v: text })
          },
          onDone () {
            if (text) {
              emitSetData?.({ k: props.prop, v: text })
            }
          },
        })
        return
      }

      const patch = await aiClient.generate(ctx)
      const value = patch?.[props.prop]

      if (value !== undefined) {
        emitSetData?.({ k: props.prop, v: value })
      }
    } finally {
      generating.value = false
    }
  }

  return {
    hasAi,
    generating,
    handleGenerate,
  }
}