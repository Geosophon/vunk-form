
import { NormalObject, VueComponentPropsType } from '@vunk/shared'
import { MaybePromise } from '@vunk/core'
import { __VkfTablesSelect } from '@vunk-form/components/tables-select'
import Core from './index.vue'
import { BasicSource } from '@vunk-form/shared'


export interface Source<P extends string = string> 
extends  BasicSource, VueComponentPropsType<typeof Core> { 
  prop?: P | P[],
  templateType: 'VkfApiTablesSelect',
}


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

