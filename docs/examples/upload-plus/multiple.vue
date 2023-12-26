<script lang="ts" setup>
import { ref } from 'vue'
import { VkfUploadPlus, _VkfUploadPlusConst } from '@vunk-form/components/upload-plus'
import { nextTick } from 'vue'

const files = ref<{
  file: File
  status: _VkfUploadPlusConst.Status
}[]>([])
const handleFileChange = (e: Event) => {
  // handlePause()
  const target = e.target as HTMLInputElement
  const targetFiles = target.files
  if (targetFiles) {
    files.value = Array.from(targetFiles).map(file => ({
      file,
      status: _VkfUploadPlusConst.Status.wait,
    }))

    nextTick(() => {

      files.value.forEach(file => {
        file.status = _VkfUploadPlusConst.Status.doUpload
      })

    })


  }
}


const pickFiles = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.multiple = true
  // input.accept = 'image/*'
  input.onchange = () => {
    files.value = Array.from(input.files || []).map(file => ({
      file,
      status: _VkfUploadPlusConst.Status.wait,
    }))
  }
  input.click()
}

const doUpload = () => {
  files.value.forEach(file => {
    if (file.status !== _VkfUploadPlusConst.Status.done) {
      file.status = _VkfUploadPlusConst.Status.doUpload
    }
   
  })
}

const doPause = () => {
  files.value.forEach(file => {
    file.status = _VkfUploadPlusConst.Status.doPause
  })
}

</script>
<template>
  <input 
    type="file" 
    multiple
    accept="image/*"
    @change="handleFileChange"
  />
  <p>
    <ElButton @click="pickFiles">
      选择文件
    </ElButton>
    <ElButton @click="doUpload">
      全部开始
    </ElButton>

    <ElButton @click="doPause">
      全部暂停
    </ElButton>
  </p>


  <VkfUploadPlus
    v-for="(fileInfo, index) in files"
    :file="fileInfo.file"
    v-model:fileStatus="fileInfo.status"
    :key="index"
    :file-service-type="'mongodb'"
    :url="'http://192.168.110.173:30200/zz-server/file'"

  >
  </VkfUploadPlus>
</template>
