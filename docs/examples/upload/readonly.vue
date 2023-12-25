<script lang="ts" setup>
import { VkfUpload } from '@vunk-form/components/upload'
import { UploadFile, UploadUserFile } from 'element-plus'
import { ref } from 'vue'

const fileList = ref<UploadUserFile[]>(
  [
    { 'name': 'element-plus-logo.svg', 'url': 'https://element-plus.org/images/element-plus-logo.svg', 'uid': 1666160271420, 'status': 'success' }, 
  ],
)

const preview = (uploadFile: UploadFile) => {
  console.log(uploadFile)
}

</script>
<template>
  <VkfUpload
    :readonly="true"
    :listType="'picture-card'"
    @preview="preview"
    :label="'upload'"
    :limit="1"
    :preview="true"
    v-model:file-list="fileList"
  ></VkfUpload>
  {{ fileList }}
</template>