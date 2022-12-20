import { ElLink } from 'element-plus'
import { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'

export interface ElLinkSource
extends VueComponentPropsType<typeof ElLink>, BasicSource { 
  templateType: 'ElLink',
  label: string,
  target?: '_blank'
}

