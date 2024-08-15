import { __VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { __VkfTemplatesLayout } from '@vunk-form/components/templates-layout'
import { __VkfTemplatesElementPlus } from '@vunk-form/components/templates-element-plus'
import { __VkfTemplatesMapbox } from '@vunk-form/components/templates-mapbox'
import { __VkfTemplatesEsri } from '@vunk-form/components/templates-esri'
import { NormalObject } from '@vunk/core'
import { __VkfTemplatesVariant } from '@vunk-form/components/templates-variant'

export interface BasicSource {
  templateIf?: ((data?: NormalObject) => boolean) | string | boolean,
  templateType?: string,
  class?: any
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
| __VkfTemplatesMapbox.Source<P>
| __VkfTemplatesEsri.Source<P>
| __VkfTemplatesLayout.ElRowSource<AllTemplatesSource<P>> 
| __VkfTemplatesLayout.ElColSource<AllTemplatesSource<P>> 
| __VkfTemplatesLayout.VkfFlexSource<AllTemplatesSource<P>>
| __VkfTemplatesElementPlus.Source
| __VkfTemplatesVariant.Source<P>




