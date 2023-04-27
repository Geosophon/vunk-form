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
  const promise = upload({
    dirId: '',
    uploads: e.file,
  }) 
  ;(e.file as NormalObject).promise = promise
  return promise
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
  ></VkfUpload>

</template>
