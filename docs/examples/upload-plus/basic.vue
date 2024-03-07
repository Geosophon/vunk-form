<script lang="ts" setup>
import { VkfUploadPlus, __VkfUploadPlus } from '@vunk-form/components/upload-plus'
import { VkfInput } from '@vunk-form/components/input'
import { ref } from 'vue'
const url = ref('http://192.168.110.173:30200/zz-server/file')
const success = (res: __VkfUploadPlus.FileInfo) => {
  console.log(res)
}
const fileServiceType = ref<__VkfUploadPlus.FileServiceType>()

</script>
<template>
  <VkfInput 
    v-model="url"
    :label="'上传地址'"
  ></VkfInput>

  <VkfInput 
    v-model="fileServiceType"
    :label="'文件服务类型'"
  ></VkfInput>

  <VkfUploadPlus
    :url="url"
    :file-service-type="fileServiceType"
    @success="success"
  ></VkfUploadPlus>
</template>