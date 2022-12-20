import { ElDivider } from 'element-plus'
import { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'

export interface ElDividerSource
extends VueComponentPropsType<typeof ElDivider>, BasicSource { 
  templateType: 'ElDivider',
  label: string,
}


