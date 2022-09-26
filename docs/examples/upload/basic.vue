<script lang="ts" setup>
import { VkfUpload } from '@vunk-form/components/upload'
import { UploadFile, UploadUserFile } from 'element-plus'
import { ref } from 'vue'

const fileList = ref<UploadUserFile[]>(
  null,
//   [
//   {
//     name: 'element-plus-logo.svg',
//     url: 'https://element-plus.org/images/element-plus-logo.svg',
//   },
//   {
//     name: 'element-plus-logo2.svg',
//     url: 'https://element-plus.org/images/element-plus-logo.svg',
//   },
// ]
)

const preview = (uploadFile: UploadFile) => {
  console.log(uploadFile)
}

</script>
<template>
  <VkfUpload
    :listType="'text'"
    @preview="preview"
    :label="'upload'"
    v-model:file-list="fileList"
  ></VkfUpload>
  {{ fileList }}
</template>