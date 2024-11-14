
import { __VkTableColumns } from '@vunk/plus/components/table-columns'
import { __VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { VueComponentPropsType } from '@vunk/shared'
import { BasicSource } from '@vunk-form/shared'

import Core from './index.vue'


export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof Core>, BasicSource { 
  prop?: P,
  templateType: 'VkfInputCollection',
}


export type Column = Omit<__VkTableColumns.Source, 'slots'> & __VkfTemplatesDefault.CoreSource


