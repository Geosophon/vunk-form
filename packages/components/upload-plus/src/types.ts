import { Status } from './const'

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

export {}
