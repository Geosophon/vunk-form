import { RestFetch } from '@vunk/core/shared/utils-fetch'
import { restFetch as platformRestFetch } from '@skzz/platform/shared/fetch/platform'
import { getToken } from '@vunk/skzz/shared/utils-auth'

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


export const downChunk =  (
  params: {
    fileId: string,
    start: number, 
    end: number,
    fileServiceType?: string,
  },
  init?: {
    onprogress?: XMLHttpRequestEventTarget['onprogress']
    xhrs?: XMLHttpRequest[]
  },
) => {

  return new Promise<{
    data: Blob
  }>((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    let url = `${restFetch.baseURL}/file/downloadByRange?fileId=${params.fileId}`

    if (params.fileServiceType) {
      url += `&fileServiceType=${params.fileServiceType}`
      xhr.setRequestHeader('fileServiceType', params.fileServiceType)
    }

    // 下载进度
    if (init?.onprogress) {
      xhr.onprogress = init?.onprogress
    }

    xhr.open('GET', url, true)
    xhr.responseType = 'blob'

    xhr.setRequestHeader('Token', getToken())
    /* 
      headers.set('tenant', 'default')
      headers.set('application', 'platform')
    */
    xhr.setRequestHeader('tenant', 'default')
    xhr.setRequestHeader('application', 'platform')


    /*
    headers.set('Content-Range', `bytes=${start}-${end}`)
    headers.set('Accept-Ranges', 'bytes')
    */
    xhr.setRequestHeader('Content-Range', `bytes=${params.start}-${params.end}`)
    xhr.setRequestHeader('Accept-Ranges', 'bytes')


    xhr.onreadystatechange = (e) => {
      const target = e.target as XMLHttpRequest
      if (xhr.readyState === 4) {
        if (xhr.status === 200 || xhr.status === 206) {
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

    xhr.onerror = () => {
      reject(xhr.response)
    }
    

    // send 报错
    

    try {
      xhr.send()
    } catch (err) {
      reject(err)
    }

    init?.xhrs?.push(xhr)

  })
}
