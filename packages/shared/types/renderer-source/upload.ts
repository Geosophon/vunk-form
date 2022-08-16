import { VkfUpload } from '@vunk-form/components/upload'
import { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared/types/basic-source'

export interface VkfUploadSource<P extends string = string> 
extends VueComponentPropsType<typeof VkfUpload>, BasicSource { 
  prop: P,
  templateType: 'VkfUpload',
}

