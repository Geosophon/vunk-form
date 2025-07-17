import type { Func } from '@vunk/core'

export type FormItemSlots = {
  label?: Func<{ label: string }>
  labelActions?: Func
  default?: Func
  after?: Func
  before?: Func
}
