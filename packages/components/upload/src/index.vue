<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, shallowRef } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { pickObject } from '@vunk/core/shared/utils-object'
import { ElUpload, UploadFile, ElLink } from 'element-plus'
import { createUploadBindProps } from '@vunk-form/shared/element-plus'
import FileVue from './file.vue'
import type { AnyFunc } from '@vunk/core'
import { useComputedReadonly } from '@vunk-form/composables'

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
    const coreBindProps = createUploadBindProps(props, ['disabled', 'fileList'])
    const uploadRef = shallowRef<{ handleRemove: AnyFunc }>()
    const handleRemove = (file: UploadFile) => {
      uploadRef.value?.handleRemove(file)
    }

    const readonly = useComputedReadonly(props)

    return {
      formItemBindProps,
      pickObject,
      coreBindProps,
      uploadRef,
      handleRemove,
      readonly,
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
        'is-readonly': readonly
      }"
      v-bind="coreBindProps"
      :fileList="fileList ?? []"
      @update:fileList="$emit('update:fileList', $event)"
      ref="uploadRef"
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
  </VkfFormItem>
</template>

<style>

.vkf-upload.is-readonly .el-upload,
.vkf-upload.is-readonly .el-upload{
  display: none;
}
.vkf-upload .el-upload-list{
  min-width: 100px;
}

</style>