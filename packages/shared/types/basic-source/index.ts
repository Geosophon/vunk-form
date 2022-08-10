import { NormalObject } from '@vunk/core'

export interface BasicSource {
  templateIf?: ((data?: NormalObject) => boolean) | string | boolean,
  templateType?: string,
  // templateSlots?: any
}