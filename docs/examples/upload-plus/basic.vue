<script lang="ts" setup>
import { VkfUploadPlus, __VkfUploadPlus } from '@vunk-form/components/upload-plus'
import { VkfInput } from '@vunk-form/components/input'
import { ref } from 'vue'
import { restFetch } from '@skzz/platform/shared/fetch/platform'
import { ElButton } from 'element-plus'

const success = (res: __VkfUploadPlus.FileInfo) => {
  console.log(res)
}
const fileServiceType = ref<__VkfUploadPlus.FileServiceType>()
const file = ref<File>()


function handleClear () {
  file.value = {} as never
}

</script>
<template>
  <ElButton
    @click="handleClear"
  >
    清除文件
  </ElButton>
  <VkfInput 
    :model-value="restFetch.baseURL"
    :label="'上传地址'"
  ></VkfInput>

  <VkfInput 
    v-model="fileServiceType"
    :label="'文件服务类型'"
  ></VkfInput>

  <VkfUploadPlus
    v-model:file="file"
    :label="'我的文件'"
    :url="restFetch.baseURL"
    :file-service-type="fileServiceType"
    @success="success"
  ></VkfUploadPlus>
</template>