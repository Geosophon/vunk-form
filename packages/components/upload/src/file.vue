<script lang="ts">
import type { Func } from '@vunk/core'
import type { UploadFile } from 'element-plus'
import type { PropType } from 'vue'
import { Check, CircleCheck, Close, Delete, Document, Download, ZoomIn } from '@element-plus/icons-vue'
import { RestFetch } from '@vunk/core/shared/utils-fetch'
import { NOOP } from '@vunk/core/shared/utils-function'
import { isCallable } from '@vunk/shared/function'
import { useLocale } from '@vunk-form/composables/element-plus'
import { ElButton, ElIcon, ElProgress, useNamespace } from 'element-plus'
import { computed, defineComponent } from 'vue'

const restFetch = new RestFetch({
  baseURL: '',
})

export default defineComponent({
  components: {
    ElProgress,
    ElIcon,
    Check,
    ZoomIn,
    Delete,
    Close,
    CircleCheck,
    Document,
    Download,
    ElButton,
  },
  props: {
    listType: {
      type: String as PropType<'picture' | 'picture-card' | 'text'>,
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
      type: [Boolean, Function],
      default: false,
    },

    previewLabel: {
      type: String,
      default: undefined,
    },
  },
  emits: {
    remove: (e: UploadFile) => e,
  },
  setup (props, { emit }) {
    const nsUpload = useNamespace('upload')
    const nsIcon = useNamespace('icon')
    const { tr } = useLocale()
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
      }
      else if (file.raw) {
        url = window.URL.createObjectURL(file.raw)
      }

      url && restFetch.download({
        url,
        fileName: file.name,
      }, {
        method: 'GET',
      })
    }

    const previewable = computed(() => {
      if (isCallable(props.preview)) {
        return props.preview(props.file)
      }
      return props.preview
    })
    const previewText = computed(() => props.previewLabel || tr('el.upload.preview', '预览'))

    const handlePreview = (file = props.file) => {
      previewable.value && props.onPreview(file)
    }

    return {
      handleRemove,
      nsIcon,
      nsUpload,
      handleDownload,
      handlePreview,
      previewText,
      previewable,
      tr,
    }
  },
})
</script>

<template>
  <!-- picture -->
  <template
    v-if="
      listType === 'picture'
        || (file.status !== 'uploading'
          && listType === 'picture-card')
    "
  >
    <img
      v-if="/\.(svg|png|jpg|jpeg)$/.test(file.name)"
      :class="nsUpload.be('list', 'item-thumbnail')"
      :src="file.url"
      alt=""
    />

    <Document
      v-else
      :class="[
        nsUpload.be('list', 'item-thumbnail'),
        nsIcon.m('document'),
      ]"
    />
  </template>

  <!-- text -->
  <div
    v-if="listType !== 'picture-card' || file.status === 'uploading'"
    :class="nsUpload.be('list', 'item-info')"
  >
    <a
      :class="nsUpload.be('list', 'item-name')"
      @click.prevent="handlePreview(file)"
    >

      <ElIcon :class="nsIcon.m('document')">
        <Document />
      </ElIcon>

      <ElIcon
        :class="[
          nsIcon.m('download'),
          nsIcon.m('download-primary'),
        ]"
        @click.stop="handleDownload(file)"
      >
        <Download />
      </ElIcon>

      <span
        :class="nsUpload.be('list', 'item-file-name')"
      >
        {{ file.name }}
      </span>
    </a>

    <div
      v-if="listType === 'picture'"
      :class="nsUpload.be('list', 'item-file-actions')"
    > 
      <ElButton
        :disabled="!previewable"
        :class="nsUpload.be('list', 'item-file-action-preview')"
        plain
        size="small"
        round 
        @click="handlePreview(file)"
      >
        {{ previewText }}
      </ElButton>

      <!-- 下载 -->
      <ElButton
        plain
        size="small"
        round
        type="primary"
        @click="handleDownload(file)"
      >
        {{ tr('vkf.common.download', '下载') }}
      </ElButton>
    </div>

    <ElProgress
      v-if="file.status === 'uploading'"
      :type="listType === 'picture-card' ? 'circle' : 'line'"
      :stroke-width="listType === 'picture-card' ? 6 : 2"
      :percentage="Number(file.percentage)"
      :style="listType === 'picture-card' ? '' : 'margin-top: 0.5rem'"
    />
  </div>

  <!-- label -->
  <label :class="nsUpload.be('list', 'item-status-label')">
    <ElIcon
      v-if="listType === 'text'"
      :class="[
        nsIcon.m('upload-success'),
        nsIcon.m('circle-check'),
      ]"
    >
      <CircleCheck />
    </ElIcon>
    <ElIcon
      v-else-if="['picture-card', 'picture'].includes(listType)"
      :class="[nsIcon.m('upload-success'), nsIcon.m('check')]"
    >
      <Check />
    </ElIcon>
  </label>
  <ElIcon
    v-if="!disabled"
    :class="nsIcon.m('close')"
    @click="handleRemove(file)"
  >
    <Close />
  </ElIcon>

  <!-- Due to close btn only appears when li gets focused disappears after li gets blurred, thus keyboard navigation can never reach close btn -->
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

    <!-- 预览 -->
    <span
      v-if="previewable"
      :class="nsUpload.be('list', 'item-preview')"
      @click="handlePreview(file)"
    >
      <ElIcon :class="nsIcon.m('zoom-in')">
        <ZoomIn />
      </ElIcon>
    </span>

    <!-- 下载 -->
    <span
      :class="nsUpload.be('list', 'item-download')"
      @click="handleDownload(file)"
    >
      <ElIcon :class="nsIcon.m('download')">
        <Download />
      </ElIcon>
    </span>

    <span
      v-if="!disabled"
      :class="nsUpload.be('list', 'item-delete')"
      @click="handleRemove(file)"
    >
      <ElIcon :class="nsIcon.m('delete')">
        <Delete />
      </ElIcon>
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
.el-upload-list__item-file-actions{
  margin-top: 4px;
  display: flex;
  gap: 8px;
}
</style>
