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

          // 如果新文件数量超过 limit，只取最后 limit 个文件
          const limit = props.limit as number
          const filesToUpload = limit && files.length > limit
            ? files.slice(files.length - limit)
            : files

          filesToUpload.forEach((file) => {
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
      raw.progress?.(true)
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

/* RTL support
   element-plus 的 upload / upload-list 用大量物理定位（right/left）和物理间距，
   下面的 :dir(rtl) 块把这些翻到对侧。能用 inset-inline-* / margin-inline-* 等
   逻辑属性的优先使用。*/

/* 1. upload-list item 内部图标 / 状态标签定位
   LTR 用 right，RTL 用 inset-inline-end 翻到物理左。*/

/* 1.1 关闭图标 */
.el-upload-list__item .el-icon--close:dir(rtl) {
  right: auto;
  left: 5px;
}

/* 1.2 关闭提示 */
.el-upload-list__item .el-icon--close-tip:dir(rtl) {
  right: auto;
  left: 5px;
}
.el-upload-list__item:hover .el-icon--close-tip:dir(rtl),
.el-upload-list__item:focus-within .el-icon--close-tip:dir(rtl) {
  right: auto;
  left: 24px;
}

/* 1.3 状态标签（text 模式） */
.el-upload-list__item-status-label:dir(rtl) {
  right: auto;
  left: 5px;
}

/* 1.4 item-delete 按钮 */
.el-upload-list__item-delete:dir(rtl) {
  right: auto;
  left: 10px;
}

/* 1.5 进度条文字 */
.el-upload-list__item .el-progress__text:dir(rtl) {
  right: auto;
  left: 0;
}

/* 2. picture 模式下 status-label 角标位置
   LTR 是 right: -17px + rotate(45deg)，RTL 翻到左 + rotate(-45deg)（镜像尖角方向）。
   内部 <i> 的 rotate(-45deg) 也要翻成 rotate(45deg) 让 √ 图标保持正向。*/
.el-upload-list--picture .el-upload-list__item-status-label:dir(rtl) {
  right: auto;
  left: -17px;
  transform: rotate(-45deg);
}
.el-upload-list--picture .el-upload-list__item-status-label i:dir(rtl) {
  transform: rotate(45deg);
}

/* 2.1 picture-card 模式下的 status-label 走 @mixin upload-success（right: -15px），
   以及 upload-cover__label 也用这个 mixin。*/
.el-upload-list--picture-card .el-upload-list__item-status-label:dir(rtl),
.el-upload-cover__label:dir(rtl) {
  right: auto;
  left: -15px;
  transform: rotate(-45deg);
}
.el-upload-list--picture-card .el-upload-list__item-status-label i:dir(rtl),
.el-upload-cover__label i:dir(rtl) {
  transform: rotate(45deg);
}

/* 3. picture-card 模式下 item 之间的间距
   LTR 是 margin: 0 8px 8px 0（每张卡右侧 8px gap），RTL 用 margin-inline-end 翻到左 */
.el-upload-list--picture-card .el-upload-list__item:dir(rtl) {
  margin-right: 0;
  margin-inline-end: 8px;
}

/* 4. picture-card item-actions 内部 icon 之间的间距
   LTR 是 margin-left: 16px = margin-inline-start: 16px */
.el-upload-list--picture-card .el-upload-list__item-actions span + span:dir(rtl) {
  margin-left: 0;
  margin-inline-start: 16px;
}

/* 5. item-name 内部 icon 与文件名的间距
   LTR 是 margin-right: 6px = margin-inline-end: 6px（gap 在 icon 之后），
   翻到 RTL 后 inline-end 落在物理左，逻辑属性自动适配。*/
.el-upload-list__item-name .el-icon:dir(rtl) {
  margin-right: 0;
  margin-inline-end: 6px;
}

/* 6. item-info 与缩略图之间的间距
   LTR 是 margin-left: 4px = margin-inline-start: 4px */
.el-upload-list__item-info:dir(rtl) {
  margin-left: 0;
  margin-inline-start: 4px;
}

/* 7. upload-cover 内部按钮间距
   LTR 是 margin-left: 35px = margin-inline-start: 35px */
.el-upload-cover__interact .btn:not(:first-child):dir(rtl) {
  margin-left: 0;
  margin-inline-start: 35px;
}

/* 8. upload-cover title 文本对齐
   LTR 是 text-align: left，RTL 用 text-align: start 翻到右 */
.el-upload-cover__title:dir(rtl) {
  text-align: start;
}

</style>