import { Media, VueComponentPropsType } from '@vunk/core'
import SelectGroup from './select-group.vue'
export interface OptionNode extends Media {
  children?: OptionNode[]
}

export interface SelectGroupSource extends VueComponentPropsType<typeof SelectGroup> {
  templateType: 'SelectGroup'
}