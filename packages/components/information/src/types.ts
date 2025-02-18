import { __VkfInputCollection } from '@vunk-form/components/input-collection'
import { __VkfTemplatesDefault } from '@vunk/form'

export type FormItem<P extends string = string> = __VkfTemplatesDefault.Source<P> 
| __VkfInputCollection.Source<P>
