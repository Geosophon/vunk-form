
import { ElDivider, ElLink } from 'element-plus'
import { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared'

export interface ElDividerSource
extends VueComponentPropsType<typeof ElDivider>, BasicSource { 
  templateType: 'ElDivider',
  label: string,
}

export interface ElLinkSource
extends VueComponentPropsType<typeof ElLink>, BasicSource { 
  templateType: 'ElLink',
  label: string,
  target?: '_blank'
}

export type Source = ElDividerSource | ElLinkSource


