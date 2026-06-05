<script lang="ts" setup>
import { VkfUpload } from '@vunk-form/components/upload'
import { VkfForm } from '@vunk-form/components/form'
import { UploadFile, UploadUserFile } from 'element-plus'
import { ref } from 'vue'

const fileListText = ref<UploadUserFile[]>([
  {
    name: 'element-plus-logo.svg',
    url: 'https://element-plus.org/images/element-plus-logo.svg',
  },
])

const fileListPicture = ref<UploadUserFile[]>([
  {
    name: 'element-plus-logo.svg',
    url: 'https://element-plus.org/images/element-plus-logo.svg',
  },
  {
    name: 'element-plus-logo2.svg',
    url: 'https://element-plus.org/images/element-plus-logo.svg',
  },
])

const fileListPictureCard = ref<UploadUserFile[]>([
  {
    name: 'element-plus-logo.svg',
    url: 'https://element-plus.org/images/element-plus-logo.svg',
  },
  {
    name: 'element-plus-logo2.svg',
    url: 'https://element-plus.org/images/element-plus-logo.svg',
  },
])

const fileListReadonly = ref<UploadUserFile[]>([
  { name: 'element-plus-logo.svg', url: 'https://element-plus.org/images/element-plus-logo.svg', uid: 1, status: 'success' },
])

const preview = (file: UploadFile) => {
  console.log(file)
}
</script>
<template>
  <h4>LTR（对照组）</h4>

  <p>text</p>
  <VkfUpload
    v-model:file-list="fileListText"
    :list-type="'text'"
    :preview="true"
    @preview="preview"
  />

  <p>picture</p>
  <VkfUpload
    v-model:file-list="fileListPicture"
    :list-type="'picture'"
    :preview="true"
    :preview-label="'预览文件'"
    @preview="preview"
  />

  <p>picture-card</p>
  <VkfUpload
    v-model:file-list="fileListPictureCard"
    :list-type="'picture-card'"
    :preview="true"
    @preview="preview"
  />

  <p>readonly</p>
  <VkfUpload
    v-model:file-list="fileListReadonly"
    :list-type="'picture-card'"
    :readonly="true"
    :preview="true"
    @preview="preview"
  />

  <h4>RTL</h4>
  <VkfForm dir="rtl">
    <p>text</p>
    <VkfUpload
      v-model:file-list="fileListText"
      :list-type="'text'"
      :preview="true"
      @preview="preview"
    />

    <p>picture</p>
    <VkfUpload
      v-model:file-list="fileListPicture"
      :list-type="'picture'"
      :preview="true"
      :preview-label="'预览文件'"
      @preview="preview"
    />

    <p>picture-card</p>
    <VkfUpload
      v-model:file-list="fileListPictureCard"
      :list-type="'picture-card'"
      :preview="true"
      @preview="preview"
    />

    <p>readonly</p>
    <VkfUpload
      v-model:file-list="fileListReadonly"
      :list-type="'picture-card'"
      :readonly="true"
      :preview="true"
      @preview="preview"
    />
  </VkfForm>
</template>
