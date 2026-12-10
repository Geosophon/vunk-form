<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, onBeforeUnmount, ref, watch, watchEffect } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { rFile as rFileApi } from '@vunk-form/shared/api-file'
import { getBaseURL } from '@vunk-form/shared/utils-fetch'
import { DownloadChunk, FileInfo } from './types'
import { ElButtonGroup, ElButton, ElInput, ElMessage } from 'element-plus'
import { Status } from './const'
import { downChunk, restFetch } from './api'
import { useModelComputed } from '@vunk/core/composables'
import { Download, CircleCloseFilled } from '@element-plus/icons-vue'
import { ToggleHandler } from '@vunk/core/shared/utils-class'
import { AnyFunc } from '@vunk/core'
import { useLocale } from '@vunk-form/composables/element-plus'
import type {} from '@vunk/shared'
export default defineComponent({
  name: 'VkfDownloadPlus',
  components: {
    VkfFormItem,
    ElButtonGroup, ElButton, ElInput,
  },
  props,
  emits,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const { tr } = useLocale()

    watchEffect(() => {
      restFetch.baseURL = props.url || getBaseURL()
    })





    /* 获取文件信息 */
    const fileInfo = ref<FileInfo>()
    rFileInfo()
    watch(() => props.fileId, rFileInfo)
    function rFileInfo () {
      if (!props.fileId) {
        return
      }
      rFileApi({
        fileId: props.fileId,
      }).then((res) => {
        fileInfo.value = res
      })
    }

    const filePrefixIcon =  computed(() => {

      if (fileStatus.value === Status.error) {
        return CircleCloseFilled
      }
      return Download
    })
    /* end of 获取文件信息 */


    /* download */
  
    const chunks = ref<DownloadChunk[]>([])

    // 下载中的xhr
    const downloadingXhrs = ref<XMLHttpRequest[]>([])

    // 整个文件的下载状态
    const fileStatus = useModelComputed({
      default: Status.wait,
      key: 'fileStatus',
    }, props, emit)
  
    
    const handleDownload = () => {
      if (!fileInfo.value) {
        return
      }
      const fileSize = fileInfo.value.size
      const fileId = fileInfo.value.id

      // 1.计算分片个数
      const chunksLength = Math.ceil(fileSize / props.chunkSize)
      
      // 2.生成分片信息
      chunks.value = Array.from({ length: chunksLength }, (_, i) => {
        const start = i * props.chunkSize
        const end = Math.min(
          start + props.chunkSize,
          fileSize,
        ) - 1

        // 如果分片已经下载
        let downloadedChunk:Partial<DownloadChunk> = {}
        if (
          chunks.value[i] 
          && chunks.value[i].start === start 
          && chunks.value[i].end === end
          && chunks.value[i].status === Status.done
        ) {
          downloadedChunk = chunks.value[i]
        }

        return {
          start,
          end,
          index: i,
          status: Status.wait,
          fileId,
          fileServiceType: props.fileServiceType,
          progress: 0,
          ...downloadedChunk,
        } as DownloadChunk
      })

      // 3.根据分片信息下载
      fileStatus.value = Status.downloading
      // 过滤出需要下载的分片
      const needDownloadChunks = chunks.value.filter(
        v => v.status === Status.wait 
        || v.status === Status.error,
      )
      rChunkFiles(needDownloadChunks).then(() => {
        // blob 会存放在 chunk 的 data中
        const blobs = chunks.value.map(item => {
          return item.data as Blob
        })
        return new Blob(
          blobs, 
          { type: 'application/octet-stream' },
        )
      }).then((blob) => {
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = fileInfo.value?.realName || tr('vkf.downloadPlus.unknownFile', '未知文件')
        a.click()
        URL.revokeObjectURL(url)
      }).then(() => {
        fileStatus.value = Status.done
      }).catch(() => {
        fileStatus.value = Status.error

        ElMessage.error(tr('vkf.downloadPlus.downloadFailed', '下载失败'))
      })
    }

    watch(() => fileStatus.value, (newVal) => {
      if (newVal === Status.doDownload) {
        handleDownload()
      }
    })

    function rChunkFiles (
      chunks: DownloadChunk[],
      max = 4,
      retrys = 10,
    ) {

      return new Promise((resolve, reject) => {
        const len = chunks.length
        let counter = 0

        if (len === 0) {
          return resolve(undefined)
        }

        // 记录各个分片的重试次数
        const retryArr:number[] = []

        const start = async () => {
          while (
            counter < len 
            // max 为请求容量
            && max > 0
          ) {
            // 进入循环减少一个容量
            max--

            // 找到需要下载的分片
            const i = chunks.findIndex(
              v => v.status === Status.wait 
              || v.status === Status.error,
            )
            const currentChunk = chunks[i]

            if (currentChunk) {
              currentChunk.status = Status.downloading
             
              downChunk(currentChunk, {
                onprogress (ev) {
                  currentChunk.progress = parseInt((ev.loaded / ev.total * 100) + '')
                },
                xhrs: downloadingXhrs.value,
              }).then((res) => {
                currentChunk.status = Status.done
                currentChunk.data = res.data

                // 释放一个容量
                max++

                counter++
              }).then(() => {
                if (counter === len) {
                  resolve(undefined)
                } else {
                  start()
                }
              }).catch(() => {
                currentChunk.status = Status.error
                const index = currentChunk.index

                if (typeof retryArr[index] !== 'number') {
                  retryArr[index] = 0
                }
                retryArr[index]++

                // eslint-disable-next-line no-console
                console.warn(
                  index, 
                  currentChunk,
                  retryArr[index], 
                  '次报错',
                )

                currentChunk.progress = -1
                if (retryArr[index] >= retrys){
                  return reject() 
                }
                max++
                start()
              })

            }

            


            
          }
        }

        start()

      })
    }
    /* end of download */


    /* 暂停下载 */
    const handlePause = () => {
      downloadingXhrs.value.forEach(xhr => {
        xhr.abort()
      })
      downloadingXhrs.value = []
      fileStatus.value = Status.pause
    }

    watch(() => fileStatus.value, (newVal) => {
      if (newVal === Status.doPause) {
        handlePause()
      }
    })


    onBeforeUnmount(() => {
      handlePause()
    })
    /* end of 暂停下载 */


    /* 断网继续下载 */
    class OnlineToggle extends ToggleHandler {
      private listener: AnyFunc
      constructor (listener: AnyFunc) {
        super()
        this.listener = listener
      }
      add () {
        window.addEventListener('online',this.listener)
        this.removeHandler = () => {
          window.removeEventListener('online', this.listener)
        }
      }
    }
    const onlineToggle = new OnlineToggle(() => {
      if (fileStatus.value === Status.error) {
        fileStatus.value = Status.doDownload
      }
    })

    // SSR 没有 window，断网继续下载监听只在浏览器端挂
    if (typeof window !== 'undefined') {
      onlineToggle.add()
    }
    onBeforeUnmount(() => {
      onlineToggle.remove()
    })
    /* end of 断网继续下载 */

    return {
      formItemBindProps,
      fileInfo,
      handleDownload,
      handlePause,
      Status,
      chunks,
      fileStatus,
      filePrefixIcon,
      tr,
    }
  },
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
    class="vkf-download-plus"
  >
    <div class="vkf-download-plus-main">
      <label
        class="vkf-download-plus-label"
      >
      
        <ElInput
          :class="{
            'is-error': fileStatus === Status.error,
          }"
          :prefix-icon="filePrefixIcon"
          :model-value="fileInfo?.realName"
          readonly
        ></ElInput>


        <div 
          v-if="
            fileStatus === Status.downloading 
              || fileStatus === Status.pause 
        
          "   
          class="vkf-download-plus-cube-x"
        >
          <div
            v-for="chunk in chunks" 
            :key="chunk.fileId + '-' + chunk.index" 
            class="vkf-download-plus-cube"
            :class="{
              'error': chunk.status == Status.error,
            }"
            :style="{
              width: 100 / chunks.length + '%',
            }"
          >
            <div           
              :class="{
                'uploading':chunk.progress > 0 && chunk.progress < 100, 
                'success':chunk.progress == 100,
              }" 
              :style="{ 
                height: chunk.progress + '%'
              }"
            >
            </div>
          </div>
        
        
                  
        </div>
      </label>
  

      <el-button-group class="vkf-download-plus-btng">
        <el-button 
          v-if="fileStatus === Status.downloading"
          type="danger"
          @click="handlePause"
        >
          {{ tr('vkf.common.pause', '暂停') }}
        </el-button>

        <el-button 
          v-else
          type="primary"
          @click="handleDownload"
        >
          {{ tr('vkf.common.download', '下载') }}
        </el-button>
      </el-button-group>
    </div>
  </VkfFormItem> 
</template>

<style>

.vkf-download-plus{
  --vkf-download-plus-height: 34px;
}
.vkf-download-plus-label{
 position: relative;
}
.vkf-download-plus-cube-x,
.vkf-download-plus-msg-x
{
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
}
.vkf-download-plus-msg-x{
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--el-color-success);
  background: var(--el-bg-color);
  animation-name: hide; /* 指定使用hide关键帧动画 */
  animation-duration: 1s; /* 动画持续时间为2秒 */
  animation-delay: 1s; /* 延迟2秒后开始动画 */
  animation-fill-mode: forwards; /* 动画结束后保持最后一帧的状态 */
}
.vkf-download-plus-msg{
  margin-left: 2px;
}
.vkf-download-plus-cube {
  float: left;
  height: 100%;
}
.vkf-download-plus-cube.error {
  background: var(--el-color-danger);
}
.vkf-download-plus-cube .success{
  background: var(--el-color-success);
}
.vkf-download-plus-cube .uploading{
  background: var(--el-color-primary);
}
.vkf-download-plus-cube .error{
  background: var(--el-color-danger);
}

.vkf-download-plus-btng >.el-button:first-child{
  border-radius: 0;
}
.vkf-download-plus-btng >.el-button{
  height: var(--vkf-download-plus-height);
}
.vkf-download-plus-main{
  display: flex;
  align-items: center;
  border: var(--el-border);
  border-radius: var(--el-border-radius-base);
}

.vkf-download-plus-label .el-input{
  --el-input-border-color: transparent;
  --el-input-focus-border-color: transparent;
  --el-input-hover-border-color: transparent;
}
.vkf-download-plus-label .el-input.is-success .el-icon{
   color: var(--el-color-success);
}
.vkf-download-plus-label .el-input.is-error .el-icon{
  color: var(--el-color-danger);
}

</style>