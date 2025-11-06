import { VkfInputFile } from '@vunk-form/components/input-file'
import { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared'
import { VkfUpload } from '@vunk/form'

export interface Source<P = string> 
extends VueComponentPropsType<typeof VkfInputFile>, BasicSource,
 VueComponentPropsType<typeof VkfUpload>{ 
  prop: P,
  templateType: 'VkfInputFile', 
}
