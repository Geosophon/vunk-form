import VkfAiProvider from './src/index.vue'
export * as __VkfAiProvider from './src/types'
export * as _VkfAiProviderCtx from './src/ctx'
export { useAi, initAiContext, useAiHost, initAiHost } from './src/use'
export type {
  AiFormClient,
  AiStreamCallbacks,
  AiGenerateContext,
  AiDialogContext,
  AiGenerateHooks,
  AiHost,
  AiConfig,
} from './src/types'

export { VkfAiProvider }
export default VkfAiProvider