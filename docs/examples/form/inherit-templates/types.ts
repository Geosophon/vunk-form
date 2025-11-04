
import { __VkfForm } from '@vunk/form'
import { __VkfInputCollection } from '@vunk-form/components/input-collection'
import { __VkfInputFile } from '@vunk-form/components/input-file'

export type FormItem<P = string> = 
  __VkfForm.FormItem<P> 
  | __VkfInputCollection.Source<P>
  | __VkfInputFile.Source<P>
