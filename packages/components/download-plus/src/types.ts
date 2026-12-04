import { rFile } from '@vunk-form/shared/api-file'
import { ApiReturnType } from '@vunk/core'
import { Status } from './const'
import { __VkfUploadPlus } from '@vunk-form/components/upload-plus'

export type FileInfo = ApiReturnType<typeof rFile>
export type FileServiceType = __VkfUploadPlus.FileServiceType

export interface DownloadChunk {
  fileId: string
  start: number
  end: number
  status: Status
  index: number
  fileServiceType?: FileServiceType
  progress: number
  data?: Blob
}



export {}
