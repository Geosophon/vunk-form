import { inject, InjectionKey, provide } from 'vue'
import type { NormalObject } from '@vunk/shared'

const vkfAiSchemaKey = Symbol('vkfAiSchemaKey') as InjectionKey<NormalObject[] | null>

export function initAiSchema (source: NormalObject[]) {
  const parent = inject(vkfAiSchemaKey, null)
  if (parent) return parent

  provide(vkfAiSchemaKey, source)
  return source
}

export function useAiSchema () {
  return inject(vkfAiSchemaKey, null)
}