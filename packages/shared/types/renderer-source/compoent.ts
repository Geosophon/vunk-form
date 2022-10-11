import type { Merge } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'

export type ComponentSource<C = undefined> = Merge<{
  templateType: 'Component',
  templateIf?: BasicSource['templateIf']
  is: any
  prop?: string
}, C> 


