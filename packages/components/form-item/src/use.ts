import { computed, ref } from 'vue'
import {
  useAi,
  useAiHost,
  type AiConfig,
  type AiDialogContext,
  type AiGenerateContext,
  type AiGenerateHooks,
} from '@vunk-form/components/ai-provider'
import { useRendererData } from '@vunk-form/composables'
import { useLocale } from '@vunk-form/composables/element-plus'
import { useAiSchema } from '@vunk-form/components/form-item-renderer'

export function useAiGenerate (props: {
  ai?: AiConfig
  aiOutput?: any
  prop?: any
  label?: string
}, options: {
  /** 生成开始前调用，此时字段尚未进入生成态 */
  onBeforeGenerate?: () => void
} = {}) {
  const aiClient = useAi()
  const aiHost = useAiHost()
  const { data, getDataValue, emitSetData } = useRendererData()
  const { tr } = useLocale()
  const aiSchema = useAiSchema()

  const generating = ref(false)
  const reasoning = ref('')
  let activeController: AbortController | null = null

  /**
   * 生成期间展示在字段下方的单行状态，展示推理内容的最新片段
   */
  const aiTip = computed(() => {
    if (!generating.value) return ''

    const text = reasoning.value
    if (!text) {
      return tr('vkf.formItem.aiThinking', 'AI 思考中…')
    }

    const tail = text.slice(-60)
    return tr('vkf.formItem.aiThinkingText', 'AI 思考中：{text}', {
      text: `${text.length > tail.length ? '…' : ''}${tail}`,
    })
  })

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

  function createContext (): AiGenerateContext {
    return {
      data: data?.value,
      getDataValue,
      emitSetData,
      client: aiClient!,
      formItem: formItem.value,
      ai: resolveConfig(),
    }
  }

  async function runGenerate (ctx: AiGenerateContext, hooks?: AiGenerateHooks) {
    if (!aiClient) return

    options.onBeforeGenerate?.()

    const controller = new AbortController()
    activeController = controller

    generating.value = true
    reasoning.value = ''
    try {
      const requestCtx = { ...ctx, signal: controller.signal }

      if (ctx.ai.stream && aiClient.generateStream) {
        let text = ''
        let firstChunk = true
        // 推理增量也算分块：它往往比正文早到几秒，宿主据此就能提前关闭弹窗
        const fireFirstChunk = () => {
          if (!firstChunk) return
          firstChunk = false
          hooks?.onFirstChunk?.(text)
        }
        await aiClient.generateStream(requestCtx, {
          onChunk (chunk) {
            text += chunk
            emitSetData?.({ k: props.prop, v: text })
            fireFirstChunk()
          },
          onReasoning (chunk) {
            reasoning.value += chunk
            fireFirstChunk()
          },
          onDone () {
            if (text) {
              emitSetData?.({ k: props.prop, v: text })
            }
          },
        })
        return
      }

      const patch = await aiClient.generate(requestCtx)
      const value = patch?.[normalizeProp(props.prop)]

      if (value !== undefined) {
        emitSetData?.({ k: props.prop, v: value })
      }
    } finally {
      activeController = null
      generating.value = false
    }
  }

  /**
   * 中止进行中的生成：客户端的 `signal` 触发后停止请求，
   * 已经写回字段的文本保留
   */
  function cancelGenerate () {
    activeController?.abort()
  }

  async function handleGenerate (event?: MouseEvent) {
    if (!aiClient || generating.value || props.prop == null) return

    const ctx = createContext()

    if (aiHost?.hasDialog) {
      const dialogCtx: AiDialogContext = {
        ...ctx,
        el: event?.currentTarget as HTMLElement | undefined,
        generate: (ai, hooks) => runGenerate(
          {
            ...ctx,
            ai: { ...ctx.ai, ...ai },
          },
          hooks,
        ),
      }
      aiHost.openDialog(dialogCtx)
      return
    }

    await runGenerate(ctx)
  }

  return {
    hasAi,
    generating,
    aiTip,
    handleGenerate,
    cancelGenerate,
  }
}