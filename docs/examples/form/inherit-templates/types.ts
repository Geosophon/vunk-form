
import { __VkfForm } from '@vunk/form'
import { __VkfInputCollection } from '@vunk-form/components/input-collection'

export type FormItem<P extends string = string> = 
  __VkfForm.FormItem<P> 
  | __VkfInputCollection.Source<P>
