import { __VkTablesV1 } from '@vunk/plus/components/tables-v1'
import { VueComponentPropsType } from '@vunk/shared'
import Core from './index.vue'
import { BasicSource } from '@vunk-form/shared'


export interface Source<P = string> 
extends  BasicSource, VueComponentPropsType<typeof Core> { 
  prop?: P,
  templateType: 'VkfTablesSelect',
}


export type Column = __VkTablesV1.Column

