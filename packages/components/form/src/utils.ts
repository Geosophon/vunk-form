import { pickObject } from '@vunk/core/shared/utils-object'
import { ColItem, FormItem, RowItem } from './types'
import { __VkfTemplatesLayout } from '@vunk-form/components/templates-layout'

/**
 * 判断 Row 中有多少空位
 * @param row 
 * @returns 
 */
export const getRowEmptySpan = (row: RowItem) => {
  return 24 - row.templateSlots.reduce((a, c) => {
    if (!c.span) {
      throw new Error('ElColSource span is required')
    }
    return a + c.span 
  }, 0)
}

/**
 * 根据 formItem 当前的 span 包装出 elCol 的数据
 * @param formItem 
 * @returns 
 */
export const genColItem = (
  formItem: FormItem,
  options: Partial<ColItem> = {},
) => {
  const span = formItem.span ?? options.span
  if (span === undefined || span === null) {
    throw new Error('genColItem ElColSource span is required')
  }
  return {
    ...options,
    
    templateType: 'ElCol',
    span,
    
    templateSlots: [
      pickObject(formItem, {
        excludes: ['span'],
      }),
    ],
  } as __VkfTemplatesLayout.ElColSource<FormItem> 
}


export const genRowItem = (
  defaultItem: ColItem,
  options: Partial<RowItem> = {},
) => {
  return {
    ...options,
    templateType: 'ElRow',
    templateSlots: defaultItem ? [
      defaultItem,
    ] : [],
  } as RowItem
  
}
