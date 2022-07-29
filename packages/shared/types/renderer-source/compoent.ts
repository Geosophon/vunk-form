import type { Merge } from '@vunk/core'

export type ComponentSource<C = undefined> = Merge<{
  templateType: 'Component',
  is: any
}, C> 


