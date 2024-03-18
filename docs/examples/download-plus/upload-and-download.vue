<script lang="ts" setup>
import { VkfUploadPlus, __VkfUploadPlus } from '@vunk-form/components/upload-plus'
import { VkfDownloadPlus } from '@vunk-form/components/download-plus'

import { ref } from 'vue'

const fileId = ref('65eeb47233b32548a8bff1fc')

const handleSuccess = (file: __VkfUploadPlus.FileInfo) => {
  fileId.value = file.fileId
}

</script>
<template>
  <VkfUploadPlus
    @success="handleSuccess"
  >
  </VkfUploadPlus>
  <VkfDownloadPlus
    :file-id="fileId"
  ></VkfDownloadPlus>
</template>