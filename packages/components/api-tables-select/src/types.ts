
import { NormalObject } from '@vunk/shared'
import { MaybePromise } from '@vunk/core'
import { __VkfTablesSelect } from '@vunk-form/components/tables-select'

export interface PaginationParams {
  pageSize: number
  start: number
  currentPage: number
}

export type ReadApi = (
  query: NormalObject,
  pagination?: PaginationParams,
) => MaybePromise<{
  rows: NormalObject[]
  total: number
}>

export type Column = __VkfTablesSelect.Column

