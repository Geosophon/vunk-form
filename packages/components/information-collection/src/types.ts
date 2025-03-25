import { __VkfInputCollection } from '@vunk-form/components/input-collection'
import { __VkfTemplatesDefault } from '@vunk/form'
import { Keyof, NormalObject } from '@vunk/shared'

export type Column<
  R extends NormalObject = NormalObject,
  SourceType extends NormalObject = __VkfTemplatesDefault.CoreSource<Keyof<R>>
> = __VkfInputCollection.Column<R, SourceType> 

