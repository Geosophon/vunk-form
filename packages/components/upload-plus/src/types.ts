import { Status } from './const'


export type FileServiceType = 'mongodb' | 'local' | 'obs' | 'oss'

export interface FileContainer {
  file?: File
  hash?: string
}

export interface Chunk {
  fileName: string
  fileHash: string
  fileSize: number
 

  /**
   * 当前块的文件
   */
  chunk: Blob
  hash: string,
  chunksLength: number
  index: number
  progress: number


  /**
   * 分割大小
   */
  sliceSize: number


  status: Status

}

/**
 * @example
 *    "filePath": "/raster/07b93085a0a5145cb09d9a1d39f43c07_微信图片_20211017140156.png",
        "fileName": "微信图片_20211017140156.png",
        "fileId": "/raster/07b93085a0a5145cb09d9a1d39f43c07_微信图片_20211017140156.png"
 */
export interface FileInfo {
  filePath: string
  fileName: string
  fileId: string
}

export {}
