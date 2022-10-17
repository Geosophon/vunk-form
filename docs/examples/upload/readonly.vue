<script lang="ts" setup>
import { VkfUpload } from '@vunk-form/components/upload'
import { UploadFile, UploadUserFile } from 'element-plus'
import { ref } from 'vue'

const fileList = ref<UploadUserFile[]>(
  [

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
    v-model:file-list="fileList"
  ></VkfUpload>
  {{ fileList }}
</template>