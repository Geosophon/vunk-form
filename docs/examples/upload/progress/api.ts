import { FirstParameter } from '@vunk/core'
import { RestFetch } from '@vunk/skzz/shared/utils-fetch'
import type { R } from '@vunk/skzz/shared'


export const restFetch = new RestFetch({
  baseURL: 'http://t1.zjsophon.com:10000/zz/scene-server',
})
export const upload = (data: FirstParameter<typeof restFetch.upload>, init?: RequestInit) => {
  return restFetch.upload(data, {
    msg: '上传成功',
    err: false,
  }, init)
}


export const request = async <T>(...args: Parameters<typeof restFetch.request>) => {
  const data = await restFetch.request(...args)
  return data as R<T>
}

export const rFileInfoById = (id: string) => {
  return request<{
    'fileName': string,
    'size': number,
    memo: string,
    realName: string,
    fileId: string,
    'id': string
  }>({
    url: '/file/getFileInfo',
    method: 'GET',
    params: {
      fileId: id,
    },
    setRequestInit: (config) => {
      const headers = config.headers as Headers
      headers.set('application', 'platform')
      headers.set('tenant', 'default')
      return config
    },
  }).then(res => {
    const data = res.datas

    return {
      ...data,
      id: data.fileId,
      name: data.realName,
      url: restFetch.baseURL + `/file/download?fileId=${data.fileId}`,
      response: data,
    }
  })
}
