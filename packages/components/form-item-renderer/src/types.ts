import { Func, NormalObject } from '@vunk/core'

export interface RendererTreeData {
  key?: string,
  templateType?: string,
  templateIf?: string | ((e: NormalObject) => boolean) | boolean
  templateProps?: NormalObject | Func
  [k: string]: any
}

