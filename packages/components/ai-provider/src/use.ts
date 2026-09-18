import { inject, InjectionKey, provide } from 'vue'
import type { AiFormClient } from './types'

const vkfAiContextKey = Symbol('vkfAiContextKey') as InjectionKey<AiFormClient>

export function initAiContext (client: AiFormClient) {
  provide(vkfAiContextKey, client)
  return client
}

export function useAi () {
  return inject(vkfAiContextKey, null)
}