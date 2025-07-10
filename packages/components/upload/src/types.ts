import { VkfUpload } from '@vunk-form/components/upload'
import { VueComponentPropsType } from '@vunk/core'
import { BasicSource } from '@vunk-form/shared'
import { UploadRawFile as _UploadRawFile, UploadProps } from 'element-plus'
import { Setter } from '@vunk-form/shared/progress-it'


export type OnExceed = UploadProps['onExceed']

export interface UploadRawFile extends _UploadRawFile {
  progress: Setter
}

export interface Source<P extends string = string> 
extends VueComponentPropsType<typeof VkfUpload>, BasicSource { 
  prop: P,
  templateType: 'VkfUpload',
}
