<script lang="ts" setup>
import { ref } from 'vue'
// import { RestFetch } from '@vunk/core/shared/utils-fetch'
import { restFetch } from '@skzz/platform/shared/fetch/platform'
import { restFetch as publicRestFetch } from '@skzz/platform/shared/fetch/public'
import { rFile } from '@skzz/platform/api/basic'
import { ElButton } from 'element-plus'
import ByPassword from './by-password/index.vue'

publicRestFetch.baseURL = import.meta.env.VITE_BASE_URL + '/data'
restFetch.baseURL = 'http://192.168.110.9:11000/api/space-manage'

// const restFetch = new RestFetch({
//   baseURL: 'http://192.168.110.9:11000',
// })

const fileId = '65d59a930e288e5add131790'
const token = 'c6f7ee1b3d995c2cacf9919b09b68a61'
const url = '/file/downloadByRange'
const download = async () => {
  downfile()
  // console.log(size)
  // rBinaryContent(1, 9, 0).then((res) => {
  //   console.log(res)
  // })
}


const SIZE = 200 * 1024 * 1024 //设置切片的大小
const downfile = async () => {

  const { size: contentLength, realName } = await rFile({ fileId })

  let chunksLength = Math.ceil(contentLength / SIZE)

  const chunks = Array.from({ length: chunksLength }, (_, i) => {
    const start = i * SIZE
    const end = Math.min((i + 1) * SIZE - 1, contentLength - 1)
    return rBinaryContent(start, end)
  })



  const res = await Promise.all(chunks)
  console.log(res)
  const blob = new Blob(res)
  console.log(blob.size)
  const a = document.createElement('a')
  const url = window.URL.createObjectURL(blob)
  a.href = url
  a.download = realName
  a.click()
}






function rBinaryContent (start: number, end: number) {
  return restFetch.response({
    url,
    method: 'GET',
    params: {
      fileId,
    },
    setRequestInit (config) {
      const headers = config.headers as Headers
      headers.set('Range', `bytes=${start}-${end}`)
      headers.set('Accept-Ranges', 'bytes')
      headers.set('fileServiceType', 'mongodb')
      headers.set('tenant', 'default')
      headers.set('application', 'platform')
      headers.set('token', token)
      return config
    },

    responseThen (res) {
      res.json().then(res => {
        console.log(res)
      })
      return res.blob()
    },
  }).then((res) => {
    return res as Blob
  })
}
</script>
<template>
  <ByPassword></ByPassword>
  <ElButton
    type="primary"
    @click="download"
  >
    下载
  </ElButton>
</template>
