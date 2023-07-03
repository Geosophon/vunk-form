import { RestFetch } from '@vunk/skzz/shared/utils-fetch'
import { R } from '@vunk/skzz'
import { Chunk } from './types'

export const restFetch = new RestFetch({
  baseURL: 'http://192.168.110.209:36800',
})


export const verify = async (data: {
  filename: string
  hash: string
}) => {
  return restFetch.request<R<{
    uploaded: boolean
    uploadedList: string[]
  }>>({
    method: 'POST',
    url: '/verify',
    data,
  }).then(res => {
    return res.datas
  })
}

/**
 * https://app.apifox.com/link/project/2335162/apis/api-92025462
 * @param data 
 * @param init 
 * @returns 
 */
export const upload = async (
  data: Chunk,
  init?: {
    onprogress: XMLHttpRequestEventTarget['onprogress']
  },
) => {

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.upload.onprogress = init?.onprogress || null
    xhr.open('post', restFetch.baseURL + '/dict/hdfs/chunk/upload')

    const form = new FormData()
    form.append('file', data.chunk)
    form.append('identifier', data.fileHash)
    form.append('filename', data.fileName)
    form.append('chunkNumber', data.index + 1 + '')

    // 思考下面的东西是否需要传输
    form.append('totalChunk', data.chunksLength + '')
    form.append('chunkSize', data.sliceSize + '')
    form.append('currentChunkSize', data.chunk.size + '')
    form.append('totalSize', data.fileSize + '')
    form.append('chunkHash', data.hash + '')

    xhr.send(form)

    xhr.onreadystatechange = (e) => {
      const target = e.target as XMLHttpRequest
      if (xhr.readyState === 4) {
        if (xhr.status === 200){
          resolve({
            data: target.response,
          })
    
        } else if (xhr.status === 500){
          reject(target.response)
        }
      }
    }

    // xhr.timeout = 5 * 1000
    // xhr.ontimeout = (e) => {
    //   reject(e)
    // }

  })
}

export const merge = async (data: {
  identifier: string,
  filename: string,
}) => {
  return restFetch.request({
    method: 'POST',
    url: '/dict/hdfs/chunk/merge',
    data,
  }, {
    err: false,
    throwResErr: true,
  }).then(res => {
    return res.datas
  })
}

