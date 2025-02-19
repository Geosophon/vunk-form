
import { __VkTableColumns } from '@vunk/plus/components/table-columns'
import { __VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { Keyof, NormalObject, VueComponentPropsType } from '@vunk/shared'
import { BasicSource } from '@vunk-form/shared'

import Core from './index.vue'
import { TableColumnCtx } from 'element-plus'


export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof Core>, BasicSource { 
  prop?: P | P[],
  templateType: 'VkfInputCollection',
}


export type Column<R extends NormalObject = NormalObject> = Omit<__VkTableColumns.Source<R>, 'slots'> 
& {
  templateType: __VkfTemplatesDefault.CoreSource['templateType']
  templateProps?: Partial<__VkfTemplatesDefault.CoreSource<Keyof<R>>> 
  expandVisible?: boolean
  createTemplateProps?: (
    e: {
      row: R,
      column: TableColumnCtx<R>,
      $index: number,
    }
  ) => Partial<__VkfTemplatesDefault.CoreSource<Keyof<R>>> 

} 

