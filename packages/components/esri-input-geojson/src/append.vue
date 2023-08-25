<script lang="ts">
import { defineComponent } from 'vue'
import { ElButton, ElButtonGroup, ElIcon, ElUpload, UploadFile } from 'element-plus'
import { Upload, Edit, MapLocation } from '@element-plus/icons-vue'
export default defineComponent({
  components: {
    ElButton, ElIcon, ElButtonGroup,
    Upload, Edit, ElUpload, MapLocation,
  },
  props: {
    disabled: Boolean,
    dialog: Boolean,
    upload: {
      type: Boolean,
      default: true,
    },
  },
  emits: {
    upload: (e: UploadFile) => e,
    edit: null,
    fly: null,
  },
  methods: {
    getFile (file: UploadFile) {
      this.$emit('upload', file)
    },
    uploadClick (e) {
      const target = e.target.querySelector('input[type=file]')
      if (!target) return
      target.click()
    },
  },
})
</script>
<template>

  <ElButtonGroup>
      <ElUpload 
        v-if="upload"
        class="el-button el-button--default vkf-esri-input-geojson__upload"
        :action="''" 
        :accept="'file'" 
        :multiple="false" 
        :show-file-list="false"
        :auto-upload="false" 
        :on-change="getFile" 
        
        :disabled="disabled"
        @click="uploadClick"
      >

        <ElIcon :color="'var(--el-color-primary)'" 
          
        >
          <Upload></Upload>
        </ElIcon>

      </ElUpload>


    <ElButton @click="$emit('edit')" :disabled="disabled" v-if="dialog">
      <ElIcon :color="'var(--el-color-primary)'">
        <Edit></Edit>
      </ElIcon>
    </ElButton>

    <ElButton @click="$emit('fly')">
      <ElIcon :color="'var(--el-color-primary)'">
        <MapLocation></MapLocation>
      </ElIcon>
    </ElButton>

  </ElButtonGroup>

</template>
<style>
.el-button.vkf-esri-input-geojson__upload{
  border-color: transparent;
  background-color: transparent;
  color: inherit;
}

</style>