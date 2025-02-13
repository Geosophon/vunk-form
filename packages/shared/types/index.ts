import { SetDataEvent } from '@vunk/core'
import { NormalObject } from '@vunk/shared'
import { Arrayable } from 'element-plus/es/utils'
import { ComponentInternalInstance, ComputedRef } from 'vue'

export * from './source'
export * from './source-manager'


export type TemplateInstances = {
  [key: string]: ComponentInternalInstance
  [key: symbol]: any
}


export interface RendererData {
  data: ComputedRef<NormalObject>
  emitSetData: (e: SetDataEvent) => void
  getDataValue: (k: Arrayable<string|number>) => any
}

