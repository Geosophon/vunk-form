<script lang="ts" setup>
import { VkfUpload } from '@vunk-form/components/upload'
import { NormalObject } from '@vunk/core'
import { UploadFile, UploadUserFile, UploadRequestHandler } from 'element-plus'
import { ref } from 'vue'
import { upload } from './api'


const fileList = ref<UploadUserFile[]>(
  [],
)

const preview = (uploadFile: UploadFile) => {
  console.log(uploadFile)
}

const httpRequest: UploadRequestHandler = (e) => {
  const controller = new AbortController()

  const promise = upload({
    dirId: '',
    uploads: e.file,
  }, {
    signal: controller.signal,
  }) 
  ;(e.file as NormalObject).promise = promise
  ;(e.file as NormalObject).controller = controller
  return promise
}
const beforeRemove = (file: UploadFile) => {
  console.log(file)
  if (file.raw) {
    (file.raw as NormalObject)?.controller.abort()
  }
  return true
}

const handleRemove = () => {
  console.log('remove')
}

</script>
<template>
  <p>value: {{ typeof fileList }} | {{ fileList }}</p>
  <VkfUpload
    :listType="'text'"
    @preview="preview"
    :label="'upload'"
    :limit="10"
    v-model:file-list="fileList"
    :httpRequest="httpRequest"
    :before-remove="beforeRemove"
    :on-remove="handleRemove"
    
  ></VkfUpload>

</template>
