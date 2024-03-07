import { RestFetch } from '@vunk/core/shared/utils-fetch'
import { Chunk, FileInfo } from './types'
import { setDefaultHeader } from '@vunk/skzz/shared/utils-fetch'
import { getToken } from '@vunk/skzz/shared/utils-auth'

export const restFetch = new RestFetch({
  baseURL: 'http://192.168.110.209:36800',
  presetRequestInit: (config) => {
    const header = config.headers as Headers
    const token = getToken()
    if (token) {
      header.set('Token', token)
    }
    return config
  },
})

/**
 * https://app.apifox.com/link/project/2475837/apis/api-126376501
 * @param data 
 * @returns 
 */
export const verify = async (params: {
  identifier: string
  fileServiceType?: string
}) => {
  return restFetch.request({
    method: 'GET',
    url: '/dict/nfs/getChunkList',
    params,
    setRequestInit (config) {
      setDefaultHeader(config)
      return config
    },
  }).then((res) => {
    return (res.datas ?? res.data) as {
      totalChunks: string,
      totalSize: number,
      uploaded: boolean,
      fileInfoList: {
        shardingMeta: {
          identifier: string,
          chunkNumber: number
        }
      }[]
    }
  }).then(data => {
    return {
      uploadedList: data.fileInfoList.map(item => item.shardingMeta.identifier + '-' + item.shardingMeta.chunkNumber),
      uploaded: data.uploaded,
    } 
  })
}

/**
 * https://app.apifox.com/link/project/2475837/apis/api-126402563
 * @param data 
 * @param init 
 * @returns 
 */
export const upload = async (
  data: Chunk,
  fileServiceType?: string,
  init?: {
    onprogress?: XMLHttpRequestEventTarget['onprogress']
    xhrs?: XMLHttpRequest[]
  },
) => {

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.upload.onprogress = init?.onprogress || null
    xhr.open('post', restFetch.baseURL + '/dict/nfs/chunk/upload')

    // 添加header
    xhr.setRequestHeader('Tenant', 'default')
    xhr.setRequestHeader('Application', 'platform')
    xhr.setRequestHeader('Token', getToken())

    const form = new FormData()
    form.append('file', data.chunk)
    form.append('identifier', data.fileHash)
    form.append('filename', data.fileName)
    form.append('chunkNumber', data.index + 1 + '')
    form.append('chunkIdentifier', data.hash + '')

    // 思考下面的东西是否需要传输
    form.append('totalChunk', data.chunksLength + '')
    form.append('chunkSize', data.sliceSize + '')
    form.append('currentChunkSize', data.chunk.size + '')
    form.append('totalSize', data.fileSize + '')

    if (fileServiceType) {
      form.append('fileServiceType', fileServiceType)
    }
   


    xhr.send(form)

    xhr.onreadystatechange = (e) => {
      const target = e.target as XMLHttpRequest
      if (xhr.readyState === 4) {
        if (xhr.status === 200){
          if (init?.xhrs) {
            const i = init.xhrs.findIndex(req => req === xhr)
            init.xhrs.splice(i, 1)
          }
          resolve({
            data: target.response,
          })
    
        } else if (xhr.status === 500){
          reject(target.response)
        }
      }
    }

    xhr.timeout = 5 * 1000
    xhr.ontimeout = (e) => {
      reject(e)
    }

    init?.xhrs?.push(xhr)

  })
}

/**
 * https://app.apifox.com/link/project/2475837/apis/api-126971833
 * @param data 
 * @returns 
 */
export const merge = async (data: {
  identifier: string,
  filename: string,
  dictId?: string,
  fileServiceType?: string,

}) => {
  return restFetch.request({
    method: 'POST',
    url: '/dict/nfs/chunk/merge',

    data,
    setRequestInit: setDefaultHeader,
  }).then(res => {
    if (res.code !== 200) {
      throw new Error(res.message)
    }
    return (res.datas ?? res.data) as FileInfo
  })
}

