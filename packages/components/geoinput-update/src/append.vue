<script lang="ts">
import { defineComponent } from 'vue'
import { ElButton, ElButtonGroup, ElIcon, ElUpload, UploadFile } from 'element-plus'
import { Upload, Edit } from '@element-plus/icons-vue'
export default defineComponent({
  components: {
    ElButton, ElIcon, ElButtonGroup,
    Upload, Edit, ElUpload,
  },
  props: {
    disabled: Boolean,
    dialog: Boolean,
  },
  emits: {
    upload: (e: UploadFile) => e,
    edit: null,
  },
  methods: {
    getFile (file: UploadFile) {
      this.$emit('upload', file)
    },
  },
})
</script>
<template>

  <ElButtonGroup>

    <ElButton class="vk-geoinput-upload-x">
      <ElUpload :class="'vk-geoinput-upload'" :action="''" :accept="'file'" :multiple="false" :show-file-list="false"
        :auto-upload="false" :on-change="getFile" :disabled="disabled">

        <ElIcon :color="'var(--el-color-primary)'">
          <Upload></Upload>
        </ElIcon>

      </ElUpload>
    </ElButton>

    <ElButton @click="$emit('edit')" :disabled="disabled" v-if="dialog">
      <ElIcon :color="'var(--el-color-primary)'">
        <Edit></Edit>
      </ElIcon>
    </ElButton>

  </ElButtonGroup>

</template>
<style>
.vk-geoinput-upload-x.vk-geoinput-upload-x{
  padding: 0;
}
.vk-geoinput-upload .el-upload{
  padding: 8px 15px;
}

</style>