import type { __VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import type { BasicSource } from '@vunk-form/shared'
import type { __VkTableColumns } from '@vunk/plus/components/table-columns'

import type { AnyFunc, Keyof, NormalObject, VueComponentPropsType } from '@vunk/shared'
import type { TableColumnCtx } from 'element-plus'
import type Core from './index.vue'
import type { __VkfInformationCollection } from '@vunk-form/components/information-collection'

export interface Source<P extends string = string>
  extends VueComponentPropsType<typeof Core>, BasicSource {
  prop?: P | P[]
  templateType: 'VkfInputCollection'
  informationProps?: Partial<__VkfInformationCollection.ComponentProps>
}

export type Column<
  R extends NormalObject = NormalObject,
  SourceType extends NormalObject = __VkfTemplatesDefault.CoreSource<Keyof<R>>,
> = Omit<__VkTableColumns.Source<R>, 'slots'>
& {
  templateType: SourceType['templateType']
  templateProps?: Partial<SourceType> | AnyFunc
  expandVisible?: boolean
  createTemplateProps?: (
    columnSlotEvent: {
      row: R
      column: TableColumnCtx<R>
      $index: number
    },
    formItemProps: {
      prop: Array<string | number>
      readonly: boolean
    },
    innerContext: {
      addExpandRowKey: (rowKey: string) => void
      removeExpandRowKey: (rowKey: string) => void
      getExpandRowKeys: () => string[]
    }
  ) => Partial<SourceType>
}
