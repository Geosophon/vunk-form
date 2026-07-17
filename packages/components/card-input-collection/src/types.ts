import { AnyFunc, Keyof, NormalObject, VueComponentPropsType } from '@vunk/shared'
import Core from './index.vue'
import { BasicSource } from '@vunk-form/shared'
import { __VkfTemplatesDefault } from '@vunk/form'
import { Func } from '@vunk/core/shared'

export interface Source<P = string> 
extends VueComponentPropsType<typeof Core>, BasicSource { 
  prop?: P,
  templateType: 'VkfCardInputCollection',
}

 
export type Column<
  R extends NormalObject = NormalObject,
  SourceType extends NormalObject = __VkfTemplatesDefault.CoreSource<Keyof<R>>,
> = SourceType & {
  createTemplateProps?: (
    columnSlotEvent: {
      row: R
      $index: number
    },
    formItemProps: SourceType,
  ) => Partial<SourceType>
}


export interface Slots {
  labelActions?: AnyFunc

  footerActions?: (e: {
    index: number
  }) => any
  
}


