import { NormalObject } from '@vunk/core'

export interface RendererTreeData {
  key?: string,
  templateType?: string,
  templateSlots?: any,
  templateIf?: string | ((e: NormalObject) => boolean) | boolean
  [k: string]: any
}
