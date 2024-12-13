import { SetDataEvent } from '@vunk/core'
import { NormalObject } from '@vunk/shared'
import { ComponentInternalInstance, ComputedRef } from 'vue'

export * from './source'
export * from './source-manager'


export type TemplateInstances = Record<string, ComponentInternalInstance>


export interface RendererData {
  data: ComputedRef<NormalObject>
  emitSetData: (e: SetDataEvent) => void
}
