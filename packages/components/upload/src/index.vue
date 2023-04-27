<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, shallowRef } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { pickObject } from '@vunk/core/shared/utils-object'
import { ElUpload, UploadFile, ElLink, UploadFiles, UploadProgressEvent, UploadRawFile as _UploadRawFile } from 'element-plus'
import { createUploadBindProps } from '@vunk-form/shared/element-plus'
import FileVue from './file.vue'
import type { AnyFunc, FirstParameter } from '@vunk/core'
import { useComputedReadonly } from '@vunk-form/composables'
import progress from 'progress-it'

type Effect = FirstParameter<progress>
type Setter= ReturnType<progress>

interface UploadRawFile extends _UploadRawFile {
  progress: Setter
}
export default defineComponent({
  name: 'VkfUpload',
  components: {
    VkfFormItem,
    ElUpload,
    FileVue,
    ElLink,
  },
  emits,
  props,
  setup (props) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const coreBindProps = createUploadBindProps(props, ['disabled', 'fileList', 'beforeUpload'])
    const uploadRef = shallowRef<{ handleRemove: AnyFunc }>()
    const handleRemove = (file: UploadFile) => {
      uploadRef.value?.handleRemove(file)
    }

    const readonly = useComputedReadonly(props)
    const onSuccess = (
      response: any, 
      uploadFile: UploadFile, 
    ) => {
      const raw = uploadFile.raw as UploadRawFile
      raw.progress(true)
      uploadFile.percentage = 100
      uploadFile.status = 'success'
    }
    const onProgress = (
      evt: UploadProgressEvent, 
      uploadFile: UploadFile,
      uploadFiles: UploadFiles,
    ) => {
      console.log(evt, uploadFile, uploadFiles)

    }
    const beforeUpload = (
      rawFile: UploadRawFile,
    ) => {

      const effect:Effect = (e, s) => {
        const file = props.fileList.find(item => item.uid === rawFile.uid)
        if (file) {
          // 保留 2 位小数
          file.percentage = Number((e * 100).toFixed(2))
          if (s === false) {
            file.status = 'uploading'
          }
        }
     
      }
      
      rawFile.progress = progress(effect)(false)
      props.beforeUpload?.(rawFile) 
      return true
    }

    return {
      formItemBindProps,
      pickObject,
      coreBindProps,
      uploadRef,
      handleRemove,
      readonly,

      onSuccess,
      onProgress,
      beforeUpload,
    }
  },
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
  >
    <ElUpload
      class="vkf-upload"
      :class="{
        'is-readonly': readonly,
        'is-empty': fileList?.length === 0
      }"
      v-bind="coreBindProps"
      :fileList="fileList ?? []"
      @update:fileList="$emit('update:fileList', $event)"
      ref="uploadRef"
      :on-success="onSuccess"
      :on-progress="onProgress"
      :before-upload="beforeUpload"
      :disabled="readonly || disabled"
    >

      <ElLink :type="'primary'">+ 选择文件</ElLink>

      <template #tip v-if="tip">
        <div class="el-upload__tip">
          {{ tip }}
        </div>
      </template>

      <template #file="{file}">
        <FileVue 
          :file="file"
          :listType="listType"
          :disabled="readonly || disabled"
          :onPreview="onPreview"
          @remove="handleRemove"
        
        ></FileVue>
      </template>

      <slot></slot>
    </ElUpload>

    <span  
    class="vkf-upload-empty-tip" 
    :class="{
      'is-readonly': readonly,
      'is-empty': fileList?.length === 0
    }">暂无</span>
  </VkfFormItem>
</template>

<style>
.vkf-upload-empty-tip{
  display: none;
}
.vkf-upload-empty-tip.is-readonly.is-empty{
  display: block;
}

.vkf-upload.is-readonly .el-upload,
.vkf-upload.is-readonly .el-upload{
  display: none;
}
.vkf-upload.is-readonly.is-empty {
  display: none;
}
.vkf-upload .el-upload-list{
  min-width: 100px;
}

</style>