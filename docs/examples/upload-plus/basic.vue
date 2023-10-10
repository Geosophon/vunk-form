<script lang="ts" setup>
import { VkfUploadPlus, __VkfUploadPlus } from '@vunk-form/components/upload-plus'
import { VkfInput } from '@vunk-form/components/input'
import { ref } from 'vue'
const url = ref('http://192.168.110.10:36800')
const success = (res: __VkfUploadPlus.FileInfo) => {
  console.log(res)
}
</script>
<template>
  <VkfInput 
    :label="'上传地址'"
    v-model="url"
  ></VkfInput>
  <VkfUploadPlus
    :url="url"
    @success="success"
  ></VkfUploadPlus>
</template>