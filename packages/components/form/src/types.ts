
import { __VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { __VkfTemplatesLayout } from '@vunk-form/components/templates-layout'
import { VueComponentPropsType } from '@vunk/shared'
import { ElCol, FormItemProp } from 'element-plus'



export type OnValidate = (prop: FormItemProp, isValid: boolean, message: string) => any  

export type LayoutProps = {
  /**
   * 如果开启 props.layout，那么
   * span 将生效
   * 1-24 之间的数字
   */
  span?: number,

  /**
   * layout 配置
   */
  templateLayout?: TemplateLayout
}


export type FormItem<P = string> = (
    __VkfTemplatesDefault.Source<P> 
  | __VkfTemplatesLayout.ElRowSource<FormItem<P>> 
  | __VkfTemplatesLayout.ElColSource<FormItem<P>> 
  | __VkfTemplatesLayout.VkfFlexSource<FormItem<P>>
) & LayoutProps

export type ColItem = __VkfTemplatesLayout.ElColSource<FormItem>

export type RowItem = __VkfTemplatesLayout.ElRowSource<
  ColItem
>


export interface TemplateLayout extends VueComponentPropsType<typeof ElCol> {
  /**
    * 允许空渲染
    */
  allowEmpty?: boolean
}



