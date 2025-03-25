import { __VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { __VkfTemplatesLayout } from '@vunk-form/components/templates-layout'
import { __VkfTemplatesElementPlus } from '@vunk-form/components/templates-element-plus'
import { __VkfTemplatesEsri } from '@vunk-form/components/templates-esri'
import { AnyFunc, NormalObject } from '@vunk/core'
import { __VkfTemplatesVariant } from '@vunk-form/components/templates-variant'

export interface BasicSource {
  /**
   * @description 渲染的组件
   */
  templateType?: string,

  /**
   * @description 渲染时提供给组件的 props
   */
  templateProps?: NormalObject | AnyFunc

  /**
   *  @description 条件渲染
   */
  templateIf?: ((data: NormalObject) => boolean) | string | boolean,

  /**
   * @description 当被 Information 渲染时, 提供的 props
   * 
   */
  informationProps?: NormalObject | AnyFunc


  /**
   * @description dom class
   */
  class?: any

  /**
   * @description 表单项的 prop
   */
  prop?: any

}

/**
 * @deprecated use __VkfTemplatesDefault.Source<P>
 * ```ts
 * import { __VkfTemplatesDefault } from '@vunk-form/components/templates-default'
 * ```
 */
export type FormItemRendererSource<P extends string = string> = __VkfTemplatesDefault.Source<P>

export type AllTemplatesSource<P extends string = string> =
  __VkfTemplatesDefault.Source<P>
| __VkfTemplatesEsri.Source<P>
| __VkfTemplatesLayout.ElRowSource<AllTemplatesSource<P>> 
| __VkfTemplatesLayout.ElColSource<AllTemplatesSource<P>> 
| __VkfTemplatesLayout.VkfFlexSource<AllTemplatesSource<P>>
| __VkfTemplatesElementPlus.Source
| __VkfTemplatesVariant.Source<P>




