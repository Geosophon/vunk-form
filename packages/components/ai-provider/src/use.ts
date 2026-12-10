import { inject, InjectionKey, provide } from 'vue'
import type { AiFormClient, AiHost } from './types'

const vkfAiContextKey = Symbol('vkfAiContextKey') as InjectionKey<AiFormClient>
const vkfAiHostKey = Symbol('vkfAiHostKey') as InjectionKey<AiHost>

export function initAiContext (client: AiFormClient) {
  provide(vkfAiContextKey, client)
  return client
}

export function useAi () {
  return inject(vkfAiContextKey, null)
}

export function initAiHost (host: AiHost) {
  provide(vkfAiHostKey, host)
  return host
}

export function useAiHost () {
  return inject(vkfAiHostKey, null)
}