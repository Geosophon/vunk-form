
import { __VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { __VkfTemplatesLayout } from '@vunk-form/components/templates-layout'


export type FormItem<P extends string = string> = (
    __VkfTemplatesDefault.Source<P> 
  | __VkfTemplatesLayout.ElRowSource<FormItem<P>> 
  | __VkfTemplatesLayout.ElColSource<FormItem<P>> 
  | __VkfTemplatesLayout.VkfFlexSource<FormItem<P>>
) & {
  /**
   * 如果开启 props.itemLayout，那么
   * span 将生效
   * 1-24 之间的数字
   */
  span?: number,
}

export type ColItem = __VkfTemplatesLayout.ElColSource<FormItem>

export type RowItem = __VkfTemplatesLayout.ElRowSource<
  ColItem
>




