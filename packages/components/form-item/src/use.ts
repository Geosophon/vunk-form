import { computed, ref } from 'vue'
import {
  useAi,
  type AiConfig,
  type AiGenerateContext,
} from '@vunk-form/components/ai-provider'
import { useRendererData } from '@vunk-form/composables'
import { useLocale } from '@vunk-form/composables/element-plus'
import { useAiSchema } from '@vunk-form/components/form-item-renderer'

export function useAiGenerate (props: {
  ai?: AiConfig
  aiOutput?: any
  prop?: any
  label?: string
}) {
  const aiClient = useAi()
  const { data, getDataValue, emitSetData } = useRendererData()
  const { tr } = useLocale()
  const aiSchema = useAiSchema()

  const generating = ref(false)

  const normalizeProp = (prop) => {
    return Array.isArray(prop)
      ? prop.join()
      : String(prop)
  }

  const formItem = computed(() => {
    return aiSchema?.find(item => normalizeProp(item.prop) === normalizeProp(props.prop))
  })

  const aiConfig = computed(() => {
    return (typeof props.ai === 'object' && props.ai !== null)
      ? props.ai
      : undefined
  })

  const hasAi = computed(() => {
    return !!aiClient
      && !!aiConfig.value
      && aiConfig.value.enable !== false
  })

  const createDefaultPrompt = (label: string) => {
    return tr(
      'vkf.formItem.aiPrompt',
      '请为表单字段「{label}」生成一个合理的值，只输出值本身。',
      { label },
    )
  }

  function resolveConfig (): AiConfig {
    const config = aiConfig.value ?? {}

    return {
      ...config,
      prompt: config.prompt ?? createDefaultPrompt(props.label ?? normalizeProp(props.prop)),
      output: config.output ?? props.aiOutput,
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
      const value = patch?.[normalizeProp(props.prop)]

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