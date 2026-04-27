<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, shallowRef } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { pickObject } from '@vunk/core/shared/utils-object'
import { ElUpload, UploadFile, ElLink, UploadFiles, genFileId, ElMessageBox } from 'element-plus'
import { createUploadBindProps } from '@vunk-form/shared/element-plus'
import FileVue from './file.vue'
import type { AnyFunc, Func } from '@vunk/core'
import { useComputedReadonly } from '@vunk-form/composables'
import { useLocale } from '@vunk-form/composables/element-plus'
import progress, { Effect } from '@vunk-form/shared/progress-it'

import type {} from 'element-plus/es/utils'
import type { UploadRawFile, OnExceed } from './types'

export default defineComponent({

  components: {
    VkfFormItem,
    ElUpload,
    FileVue,
    ElLink,
  },
  props,
  emits,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const { tr } = useLocale()
    const coreBindProps = createUploadBindProps(props, ['disabled', 'fileList', 'beforeUpload', 'onSuccess'])
    const uploadRef = shallowRef<{ 
      handleRemove: AnyFunc,
      abort: AnyFunc,
      clearFiles: AnyFunc
      handleStart: Func<File>
      submit: AnyFunc
    }>()
    const handleRemove = (file: UploadFile) => {
      uploadRef.value?.handleRemove(file)
      uploadRef.value?.abort(file)
      emit('update:fileList', props.fileList)
    }

    const handleExceed: OnExceed = (files, uploadFiles) => {
      if (props.onExceed) {
        props.onExceed(files, uploadFiles)
        return 
      } 

      if (props.exceedable) {

        const doUpload = () => {
          uploadRef.value?.clearFiles()
          files.forEach((file) => {
            ;(file as unknown as UploadFile).uid = genFileId()
            uploadRef.value?.handleStart(file)
          })
          uploadRef.value?.submit()
        }

        if (props.confirmExceed) {
          ElMessageBox.confirm(
            tr('vkf.upload.exceedConfirm', '已超过最大上传数量限制，是否使用新文件重新上传？'),
            tr('el.messagebox.title', '提示'),
            {
              confirmButtonText: tr('el.upload.continue', '继续'),
              cancelButtonText: tr('el.messagebox.cancel', '取消'),
              type: 'warning',
            },
          ).then(doUpload)
        } else {
          doUpload()
        }
        
   
      }




    }

    const readonly = useComputedReadonly(props)
    const onSuccess = (
      response: any, 
      uploadFile: UploadFile, 
      uploadFiles: UploadFiles,
    ) => {
      const raw = uploadFile.raw as UploadRawFile
      raw.progress(true)
      uploadFile.percentage = 100
      uploadFile.status = 'success'

      props.onSuccess?.(response, uploadFile, uploadFiles)
    }

    const beforeUpload = async  (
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
      if (props.beforeUpload) {
        const res = await props.beforeUpload?.(rawFile) 
        return res
      }
    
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
      // onProgress,
      beforeUpload,
      handleExceed,
      tr,
    }
  },
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
  >
    <ElUpload
      v-bind="coreBindProps"
      ref="uploadRef"
      class="vkf-upload"
      :class="{
        'is-readonly': readonly,
        'is-empty': fileList?.length === 0,
        'is-limit': limit && fileList?.length >= limit,
        'is-exceedable': exceedable
      }"
      :file-list="fileList ?? []"
      :on-success="onSuccess"
      :before-upload="beforeUpload"
      :disabled="readonly || disabled"
      :on-exceed="handleExceed"
      @update:file-list="$emit('update:fileList', $event)"
    >
      <slot>
        <ElLink :type="'primary'">
          + {{ tr('vkf.upload.selectFile', '选择文件') }}
        </ElLink>
      </slot>

      <template
        v-if="tip"
        #tip
      >
        <div class="el-upload__tip">
          {{ tip }}
        </div>
      </template>

      <template #file="{file}">
        <FileVue 
          :file="file"
          :list-type="listType"
          :disabled="readonly || disabled"
          :on-preview="onPreview"
          :preview="preview"
          :on-download="onDownload"
          :preview-label="previewLabel"
          @remove="handleRemove"
        ></FileVue>
      </template>
    </ElUpload>

    <span  
      class="vkf-upload-empty-tip" 
      :class="{
        'is-readonly': readonly,
        'is-empty': fileList?.length === 0
      }"
    >{{ tr('vkf.upload.empty', '暂无') }}</span>
  </VkfFormItem>
</template>

<style>
.vkf-upload {
  width: 100%;
}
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

.vkf-upload.is-limit:not(.is-exceedable) .el-upload{
  display: none;
}

</style>