<script lang="ts">
import { UploadFile, useLocale, useNamespace , ElIcon, ElProgress } from 'element-plus'
import { defineComponent, PropType } from 'vue'
import { Check, ZoomIn, Delete, Close, CircleCheck, Document, Download  } from '@element-plus/icons-vue'
import { Func } from '@vunk/core'
import { NOOP } from '@vunk/core/shared/utils-function'
import { RestFetch } from '@vunk/core/shared/utils-fetch'

const restFetch = new RestFetch({
  baseURL: '',
})

export default defineComponent({
  components: {
    ElProgress, ElIcon,
    Check, 
    ZoomIn,
    Delete, Close, CircleCheck, Document, Download,
  },
  props: {
    listType: {
      type: String as PropType<'picture'| 'picture-card'|'text'>,
      default: 'text',
    },
    file: {
      type: Object as PropType<UploadFile>,
      default: () => ({}),
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    onPreview: {
      type: Function as PropType<Func<UploadFile>>,
      default: () => NOOP,
    },
    onDownload: {
      type: Function as PropType<Func<UploadFile>>,
      default: undefined,
    },
    preview: {
      type: Boolean,
      default: false,
    },
  },
  emits: {
    'remove': (e: UploadFile) => e,
  },
  setup (props, { emit }) {

    const nsUpload = useNamespace('upload')
    const nsIcon = useNamespace('icon')
    const { t } = useLocale()
    const handleRemove = (file = props.file) => {
      emit('remove', file)
    }
    const handleDownload = (file = props.file) => {

      if (props.onDownload) {
        props.onDownload(file)
        return
      }
      let url = ''
      if (file.url) {
        url = file.url
      } else if (file.raw) {  
        url = window.URL.createObjectURL(file.raw)
      }
       
      url && restFetch.download({
        url: url,
        fileName: file.name,
      }, {
        method: 'GET',
      })

    }

    return {
      handleRemove,
      t,
      nsIcon,
      nsUpload,
      handleDownload,
    }
  },
})
</script>
<template>
  <!-- picture -->
  <template
    v-if="
      listType === 'picture' ||
        (file.status !== 'uploading'
          && listType === 'picture-card')
    "
  >
    <img 
      v-if="/\.(svg|png|jpg|jpeg)$/.test(file.name)"  
      :class="nsUpload.be('list', 'item-thumbnail')" 
      :src="file.url" 
      alt=""
    />
    <Document v-else />
  </template>

  <!-- text -->
  <div
    v-if="
      listType !== 'picture' &&
        (file.status === 'uploading' || listType !== 'picture-card')
    " 
    :class="nsUpload.be('list', 'item-info')"
  >
    <a
      :class="nsUpload.be('list', 'item-name')"
      @click.prevent="onPreview(file)"
    >

      <el-icon :class="nsIcon.m('document')">
        <Document />
      </el-icon>

      <el-icon
        :class="[
          nsIcon.m('download'),
          nsIcon.m('download-primary')
        ]"
        @click="handleDownload(file)"
      >
        <Download />
      </el-icon>

      <span :class="nsUpload.be('list', 'item-file-name')">
        {{ file.name }}
      </span>
    </a>
    <el-progress 
      v-if="file.status === 'uploading'" 
      :type="listType === 'picture-card' ? 'circle' : 'line'"
      :stroke-width="listType === 'picture-card' ? 6 : 2" 
      :percentage="Number(file.percentage)"
      :style="listType === 'picture-card' ? '' : 'margin-top: 0.5rem'"
    />
  </div>

  <label :class="nsUpload.be('list', 'item-status-label')">
    <el-icon
      v-if="listType === 'text'"
      :class="[
        nsIcon.m('upload-success'),
        nsIcon.m('circle-check')
      ]"
    >
      <circle-check />
    </el-icon>
    <el-icon
      v-else-if="['picture-card', 'picture'].includes(listType)"
      :class="[nsIcon.m('upload-success'), nsIcon.m('check')]"
    >
      <Check />
    </el-icon>
  </label>

  <el-icon 
    v-if="!disabled" 
    :class="nsIcon.m('close')"
    @click="handleRemove(file)"
  >
    <Close />
  </el-icon>

  <!-- Due to close btn only appears when li gets focused disappears after li gets blurred, thus keyboard navigation can never reach close btn-->
  <!-- This is a bug which needs to be fixed -->
  <!-- TODO: Fix the incorrect navigation interaction -->
  <!-- <i v-if="!disabled" :class="nsIcon.m('close-tip')">{{
      t('el.upload.deleteTip')
  }}</i> -->

  <!-- picture-card -->
  <span 
    v-if="listType === 'picture-card'" 
    :class="nsUpload.be('list', 'item-actions')"
  >
    <span
      v-if="preview"
      :class="nsUpload.be('list', 'item-preview')"
      @click="onPreview(file)"
    >
      <el-icon :class="nsIcon.m('zoom-in')">
        <zoom-in />
      </el-icon>
    </span>

    <!-- 下载 -->
    <span 
      :class="nsUpload.be('list', 'item-download')" 
      @click="handleDownload(file)"
    >
      <el-icon :class="nsIcon.m('download')">
        <Download />
      </el-icon>
    </span>


    <span
      v-if="!disabled"
      :class="nsUpload.be('list', 'item-delete')"
      @click="handleRemove(file)"
    >
      <el-icon :class="nsIcon.m('delete')">
        <Delete />
      </el-icon>
    </span>
  </span>
</template>
<style>
.el-upload-list__item-status-label{
  z-index: 1;
}
.el-upload-list__item .el-icon--close{
  z-index: 1;
}
.el-upload-list__item-name .el-icon.el-icon--download-primary{
  color: var(--el-color-primary);
}
</style>
