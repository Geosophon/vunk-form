<script lang="ts" setup>
import type { __VkFileViewer } from '@vunk/plus/components/file-viewer'
import type { UploadFile, UploadUserFile } from 'element-plus'
import officePreset from '@file-viewer/preset-office'
import { VkfUpload } from '@vunk-form/components/upload'
import { VkFileViewer } from '@vunk/plus/components/file-viewer'
import { ElDialog } from 'element-plus'
import { ref } from 'vue'

const fileList = ref<UploadUserFile[]>([])

const visible = ref(false)
const currentFile = ref<UploadFile>()

const options: __VkFileViewer.FileViewerOptions = {
  theme: 'light',
  preset: officePreset,
  rendererMode: 'replace',
}

function preview (file: UploadFile) {
  currentFile.value = file
  visible.value = true
}
</script>

<template>
  <VkfUpload
    v-model:file-list="fileList"
    :list-type="'text'"
    :preview="true"
    :preview-label="'预览'"
    @preview="preview"
  ></VkfUpload>

  <ElDialog
    v-model="visible"
    class="vkf-upload-preview-dialog"
    :title="currentFile?.name"
    width="80%"
    append-to-body
    destroy-on-close
  >
    <VkFileViewer
      v-if="visible && currentFile"
      :file="currentFile.raw"
      :url="currentFile.raw ? undefined : currentFile.url"
      :name="currentFile.name"
      :size="currentFile.size"
      :options="options"
    ></VkFileViewer>
  </ElDialog>
</template>

<style>
.vkf-upload-preview-dialog .el-dialog__body {
  height: 70vh;
}
.vkf-upload-preview-dialog .vk-file-viewer {
  height: 100%;
}
</style>
