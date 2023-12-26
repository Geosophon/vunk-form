<script lang="ts" setup>
import { ref } from 'vue'
import { VkfUploadPlus } from '@vunk-form/components/upload-plus'

const files = ref<File[]>([])
const handleFileChange = (e: Event) => {
  // handlePause()
  const target = e.target as HTMLInputElement
  const targetFiles = target.files
  if (targetFiles) {
    files.value = Array.from(targetFiles)
  }
}
</script>
<template>
  <input 
    type="file" 
    multiple
    accept="image/*"
    @change="handleFileChange"
  />

  <VkfUploadPlus
    v-for="(file, index) in files"
    :file="file"
    :key="index"
    :file-service-type="'mongodb'"
    :url="'http://192.168.110.173:30200/zz-server/file'"

  >
  </VkfUploadPlus>
</template>
