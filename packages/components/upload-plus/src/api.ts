import { RestFetch } from '@vunk/core/shared/utils-fetch'
import { Chunk, FileInfo } from './types'
import { setDefaultHeader } from '@vunk/skzz/shared/utils-fetch'
import { getToken, getTenant } from '@vunk/skzz/shared/utils-auth'
import { restFetch as platformRestFetch } from '@skzz/platform/shared/fetch/platform'

export const restFetch = new RestFetch({
  baseURL: platformRestFetch.baseURL,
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
 * https://app.apifox.com/link/project/2475837/apis/api-142740756
 * @param data 
 * @returns 
 */
export const verify = async (data: {
  identifier: string
  fileServiceType?: string
}) => {
  return restFetch.request({
    method: 'POST',
    url: '/file/chunk/verify',
    data,
    setRequestInit (config) {
      setDefaultHeader(config)
      if (getTenant()) {
        const headers = config.headers as Headers
        headers.set('Tenant', getTenant())
      }
      return config
    },
  }).then((res) => {
    if (res.code !== 200) {
      throw res
    }

    return (res.datas ?? res.data) as {
      totalChunks: string,
      totalSize: number,
      alreadyUploaded: boolean,
      chunkList: {
        identifier: string,
        chunkNumber: number,
      }[]
      mergedFile?: FileInfo
    }
  }).then(data => {
    return {
      uploadedList: data.chunkList.map(item => item.identifier + '-' + (item.chunkNumber - 1)),
      uploaded: data.alreadyUploaded,
      mergedFile: data.mergedFile,
    } 
  })
}

/**
 * https://app.apifox.com/link/project/2475837/apis/api-142738859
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
    const removeXhr = () => {
      if (!init?.xhrs) {
        return
      }
      const i = init.xhrs.findIndex(req => req === xhr)
      if (i > -1) {
        init.xhrs.splice(i, 1)
      }
    }

    xhr.upload.onprogress = init?.onprogress || null
    xhr.open('post', restFetch.baseURL + '/file/chunk/upload')

    // 添加header
    xhr.setRequestHeader('Tenant', getTenant() || 'default')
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
   

    // 断网抛出异常
    xhr.onerror = (e) => {
      removeXhr()
      reject(e)
    }

    xhr.onabort = () => {
      removeXhr()
      reject(new DOMException('Upload aborted', 'AbortError'))
    }

    xhr.send(form)

    xhr.onreadystatechange = (e) => {
      const target = e.target as XMLHttpRequest
      if (xhr.readyState === 4) {
        if (xhr.status === 200){
          removeXhr()
          resolve({
            data: target.response,
          })
    
        } else {
          removeXhr()
          reject(target.response)
        }
      }
    }

    xhr.timeout = 5 * 1000
    xhr.ontimeout = (e) => {
      removeXhr()
      reject(e)
    }

    init?.xhrs?.push(xhr)

  })
}

/**
 * https://app.apifox.com/link/project/2475837/apis/api-142739330
 * @param data 
 * @returns 
 */
export const merge = async (data: {
  identifier: string,
  filename: string,
  dictId?: string,
  fileServiceType?: string,
  totalChunk: number,
}) => {
  return restFetch.request({
    method: 'POST',
    url: '/file/chunk/merge',

    data,
    setRequestInit: (config) => {
      setDefaultHeader(config)
      if (getTenant()) {
        const headers = config.headers as Headers
        headers.set('Tenant', getTenant())
      }
      return config
    },
  }).then(res => {
    if (res.code !== 200) {
      throw new Error(res.message)
    }
    return (res.datas ?? res.data) as FileInfo
  })
}

