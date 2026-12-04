import { ApiReturnType } from '@vunk/core'
import type { UploadUserFile } from 'element-plus'
import { rFile } from '#s/demo-platform'

export type UploadSkzzFile = UploadUserFile & {
  raw?: File & {
    promise: Promise<any>
    controller: AbortController
  }
  response: ApiReturnType<typeof rFile>['response']
}

