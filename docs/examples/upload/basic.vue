<script lang="ts" setup>
import { VkfUpload } from '@vunk-form/components/upload'
import { UploadFile, UploadUserFile } from 'element-plus'
import { ref } from 'vue'

const fileList = ref<UploadUserFile[]>(
  [
    {
      name: 'element-plus-logo.svg',
      url: 'https://element-plus.org/images/element-plus-logo.svg',
      
    },
    {
      name: 'element-plus-logo2.svg',
      url: 'https://element-plus.org/images/element-plus-logo.svg',
    },
  ],
)

const preview = (uploadFile: UploadFile) => {
  console.log(uploadFile)
}

</script>
<template>
  <p>value: {{ typeof fileList }} | {{ fileList }}</p>
  <VkfUpload
    v-model:file-list="fileList"
    :list-type="'picture'"
    :label="'upload'"
    :limit="3"
    :exceedable="true"
    :confirm-exceed="true"
    :multiple="true"
    :preview="true"
    :preview-label="'预览文件'"
    @preview="preview"
  ></VkfUpload>
</template>