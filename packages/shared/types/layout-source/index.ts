import { VueComponentPropsType } from '@vunk/core'
import { ElCol, ElRow } from 'element-plus'
import { BasicSource } from '@vunk-form/shared/types/basic-source'


export interface ElRowSource<S> extends VueComponentPropsType<typeof ElRow>, BasicSource{
  templateType: 'ElRow' 
  templateSlots: S[] 
}

export interface ElColSource<S> extends VueComponentPropsType<typeof ElCol>, BasicSource{
  templateType: 'ElCol'
  templateSlots: S[] 
}

type GlobalValues = 'inherit'| 'initial' | 'unset'
interface VkfFlex {
  justify?: 'center'|'start'|'end'|'flex-start'|'flex-end'|'left'|'right'
  |'baseline'| 'first baseline'| 'last baseline'| 'space-between'| 'space-around'| 'space-evenly'| 'stretch' 
  | 'safe center' | 'unsafe center'
  | GlobalValues,

  align?: 'normal'| 'stretch'
  | 'center' | 'start'|'end'|'flex-start'|'flex-end'| 'self-start'| 'self-end'
  |'baseline'| 'first baseline'| 'last baseline'
  | 'safe center' | 'unsafe center'
  | GlobalValues,

  direction?: 'row'|'row-reverse'
  |'column'| 'column-reverse'
  | GlobalValues,

  wrap?: 'nowrap'| 'wrap'| 'wrap-reverse'
  |GlobalValues|'revert'| 'revert-layer',

}
type IntrinsicSizing = 'max-content' | 'min-content'| 'fit-content'
interface VkfFlexItem {
  grow?: number
  | GlobalValues | 'revert',
  shrink?: number
  | GlobalValues | 'revert',
  basis?: string | IntrinsicSizing
  | GlobalValues | 'revert'| 'revert-layer'
  | 'content',
  overflow?: 'hidden'| 'visible'| 'scroll'| 'auto' | string

}

export interface VkfFlexSource<S> extends VkfFlex, VkfFlexItem, BasicSource {
  templateType: 'VkfFlex',
  templateSlots?: S[] 
  [s: string]: any
}

export type LayoutSourceEnhance<S> =
  ElRowSource<S>
 | ElColSource<S>
 | VkfFlexSource<S>
