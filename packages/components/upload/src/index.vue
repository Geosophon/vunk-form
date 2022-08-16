<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { pickObject } from '@vunk/core/shared/utils-object'
import { ElUpload, UploadFile, useLocale, useNamespace } from 'element-plus'
import { createUploadBindProps } from '@vunk-form/shared/element-plus'
import FileVue from './file.vue'

export default defineComponent({
  name: 'VkfUpload',
  components: {
    VkfFormItem,
    ElUpload,
    FileVue,

  },
  emits,
  props,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const coreBindProps = createUploadBindProps(props)
    const nsUpload = useNamespace('upload')
    const nsIcon = useNamespace('icon')
    const { t } = useLocale()
    const handleRemove = (file: UploadFile) => {
      emit('remove', file)
    }

    return {
      formItemBindProps,
      pickObject,
      coreBindProps,
      nsUpload,
      nsIcon,
      t,
      handleRemove,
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
      @update:fileList="$emit('update:fileList', $event)"
    >
      <el-button type="text">+ 选择文件</el-button>

      <template #tip v-if="tip">
        <div class="el-upload__tip">
          {{ tip }}
        </div>
      </template>

      <template #file="{file}">
        <FileVue 
          :file="file"
          :listType="listType"
          :disabled="disabled"
          :onPreview="onPreview"
        ></FileVue>
      </template>

      <slot></slot>
    </ElUpload>
  </VkfFormItem>
</template>
