import { PropType } from 'vue'
import { ReadApi } from './types'
import { _VkfTablesSelectCtx } from '@vunk-form/components/tables-select'
import { pickObject } from '@vunk/shared/object'
import { NormalObject } from '@vunk/shared'

const tablesSelectProps = pickObject(_VkfTablesSelectCtx.props, {
  excludes: [
    'currentPage',
    'pageSize',
    'total',
    'data',
    'start',
  ],
})

export const props = {
  ...tablesSelectProps,
  
  /**
   * @description 读取数据的api
   */
  readApi: {
    type: Function as PropType<ReadApi>,
    default: (() => ({ rows: [], total: 0 })),
  },

  /**
   * @description 获取完整数据
   * @default props.rApi({ ids: ids.join(',') })
   */
  getRows: {
    type: Function as PropType<
      (ids: any[]) => Promise<NormalObject[]>
    >,
    default: undefined,
  },

  /**
   * query表单配置
   */
  queryItems: {
    type: Array as PropType<any[]>,
    default: () => ([]),
  },

  /**
   * query表单是否继承父级模板
   */
  inheritTemplates: {
    type: Boolean,
    default: false,
  },
  

}

export const emits = {
  ..._VkfTablesSelectCtx.emits,
}

