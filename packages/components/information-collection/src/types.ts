import { __VkfInputCollection } from '@vunk-form/components/input-collection'
import { __VkfTemplatesDefault } from '@vunk/form'
import { Keyof, NormalObject, VueComponentPropsType } from '@vunk/shared'
import type Core from './index.vue'

export type Column<
  R extends NormalObject = NormalObject,
  SourceType extends NormalObject = __VkfTemplatesDefault.CoreSource<Keyof<R>>
> = __VkfInputCollection.Column<R, SourceType> 

export type ComponentProps = VueComponentPropsType<typeof Core>

