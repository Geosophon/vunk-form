<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, ref, watchEffect } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { Chunk } from './types'
import { ElInput, ElButtonGroup, ElButton, ElMessage, ElIcon } from 'element-plus'
import { Status } from './const'
import { createFileChunk, calculateFileHashSample } from '@vunk-form/shared/upload'
import { upload, merge, verify } from './api'
import { SuccessFilled, CircleCloseFilled, UploadFilled } from '@element-plus/icons-vue'
import { restFetch } from './api'
import type {} from 'element-plus/es/utils'
import { useModelComputed } from '@vunk/core/composables'
import { onBeforeUnmount } from 'vue'
import { watch } from 'vue'

export default defineComponent({
  name: 'VkfUploadPlus',
  components: {
    VkfFormItem,
    ElInput, ElButtonGroup, ElButton, ElIcon, SuccessFilled,
  },
  emits,
  props,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const uuid = Math.random().toString(36).slice(-8)
    const containerFile = useModelComputed({
      default: null as unknown as File,
      key: 'file',
    },  props, emit)


    const fileStatus = useModelComputed({
      default: Status.wait,
      key: 'fileStatus',
    },  props, emit)

    watch(() => fileStatus.value, (v, ov) => {
 
      if (v === Status.doUpload) {
        handleUpload()
      }

      if (v === Status.doPause) {
        if (ov === Status.uploading) {
          handlePause()
        } else {
          fileStatus.value = ov
        }
       
      }

    })

    const containerHash = ref('')
    const chunks = ref<Chunk[]>([])
    const uploadingXhrs = ref<XMLHttpRequest[]>([])
    const filePrefixIcon =  computed(() => {
      if (fileStatus.value === Status.done) {
        return SuccessFilled
      }
      if (fileStatus.value === Status.error) {
        return CircleCloseFilled
      }
      return UploadFilled
    })

    watchEffect(() => {
      if (props.url)
        restFetch.baseURL = props.url
    })
  
    const handleFileChange = (e: Event) => {
      handlePause()
      const target = e.target as HTMLInputElement
      const file = target.files?.[0]
      if (file) {
        containerFile.value = file
        // emit('update:file', file)
        fileStatus.value = Status.wait
      }
    }
   

    const handleUpload = async () => {
      if (!containerFile.value) return
      fileStatus.value = Status.uploading
      const chunkFiles = createFileChunk(containerFile.value, props.size)

      const hash = await calculateFileHashSample(containerFile.value)

      // const isSameFile = container.hash === hash
      // let uploadedList: string[] = []
    
      containerHash.value = hash


      
      // if (isSameFile) {
      //   uploadedList = chunks.value.filter(v => v.status === Status.done).map(v => v.hash)
      // } else {

      // 判断文件是否在服务器上存在, 
      const { uploadedList, uploaded } = await verify({
        identifier: hash,
      })

      // }

   
      // [TODO] 秒传功能
      // const uploaded = false


      if (uploaded) {
        
        ElMessage({
          type: 'success',
          message: '上传成功',
        })
        return 
      }


      const sliceSize = chunkFiles[0].size
      
      chunks.value = chunkFiles.map((chunk, index) => {
        // const _container = container as Required<FileContainer>
        const chunkHash = containerHash.value + '-' + index
        return {
          fileName: containerFile.value.name,
          fileHash: containerHash.value,
          fileSize: containerFile.value.size,

          chunk: chunk,
          hash: chunkHash,
          index,
          progress: uploadedList.indexOf(chunkHash) > -1 ? 100 : 0,
          
          // 其他
          chunksLength: chunkFiles.length,
          sliceSize: sliceSize,
          status: Status.wait,
        }
      })

      console.log('chunks', chunks.value)
      console.log('uploadedList', uploadedList)

      const needUpload = chunks.value
        .filter(v => uploadedList.indexOf(v.hash) === -1)

        
      cUploadedChunks(
        needUpload,
      ).then(() => {
        return cFile()
      }).then(() => {
        fileStatus.value = Status.done
      }).catch(() => {
        fileStatus.value = Status.error
      })


    }


    const handlePause = () => {
    
      uploadingXhrs.value.forEach(xhr => {
        xhr.abort()
      })
      uploadingXhrs.value = []
      fileStatus.value = Status.pause
    }



    async function cUploadedChunks (
      urls: Chunk[], 
      max = 4,
      retrys = 10,
    ) {

      return new Promise((resolve, reject) => {
        const len = urls.length
        let counter = 0
        const retryArr:number[] = []
        const start = async () => {
          while (counter < len && max > 0) {
            max--
            const i = urls.findIndex(v => v.status === Status.wait || v.status === Status.error)
            const currentChunk = urls[i]
            if (currentChunk) {
              currentChunk.status = Status.uploading
              upload(currentChunk, props.fileServiceType,{
                onprogress (ev) {
                  chunks.value[currentChunk.index].progress =  parseInt((ev.loaded / ev.total * 100) + '')
                },
                xhrs: uploadingXhrs.value,
              }).then(() => {
                urls[i].status = Status.done
                max++
                counter++
              }).then(() => {
                if (counter === len) {
                  resolve(undefined)
                } else {
                  start()
                }
              }).catch(() => {
                const index = urls[i].index
                
                urls[i].status = Status.error
                if (typeof retryArr[index] !== 'number'){
                  retryArr[index] = 0
                }
                retryArr[index]++

                // eslint-disable-next-line no-console
                console.warn(
                  index, 
                  urls[i],
                  retryArr[index], 
                  '次报错',
                )
                chunks.value[index].progress = -1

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
   

    function cFile () {
      if (!containerFile.value) return
      if (!containerHash.value) return

      return merge({
        filename: containerFile.value.name,
        identifier: containerHash.value,
        fileServiceType: props.fileServiceType,
        dictId: props.dictId,
      }).then((res) => {
        emit('success', res)
      }).catch((err) => {
        // eslint-disable-next-line no-console
        console.error('合并失败', err)
        
        ElMessage({
          type: 'error',
          message: '合并失败',
        })

        throw err
      })
    }


    onBeforeUnmount(() => {
      handlePause()
    })

    

    return {
      formItemBindProps,
      handleFileChange,
      uuid,
      containerFile,

      handleUpload,
      fileStatus,
      chunks,
      Status,
      filePrefixIcon,
      handlePause,

    }
  },
})
</script>
<template>
  <VkfFormItem
     v-bind="formItemBindProps"
     class="vkf-upload-plus"
  >
    <div class="vkf-upload-plus-main">
      <label :for="uuid" class="vkf-upload-plus-label">
        
          <ElInput 
            :class="{
              'is-success': fileStatus === Status.done,
              'is-error': fileStatus === Status.error,
            }"
            :modelValue="containerFile?.name"
            :prefixIcon="filePrefixIcon"
            :placeholder="'请选择文件'"
          >
          </ElInput>
          
          <div 
            class="vkf-upload-plus-msg-x"
            v-if="fileStatus === Status.done"
          >

              <ElIcon>
                <SuccessFilled></SuccessFilled>
              </ElIcon>
              <span class="vkf-upload-plus-msg">
                上传成功
              </span>

           
          </div>

          <div 
            class="vkf-upload-plus-cube-x"   
            v-if="
            fileStatus === Status.uploading 
            || fileStatus === Status.pause 

            "
          >
            <div class="vkf-upload-plus-cube" 
              v-for="chunk in chunks" 
              :key="chunk.hash"
              :class="{
                'error': chunk.status == Status.error,
              }"
              :style="{
                width: 100 / chunk.chunksLength + '%',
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
      <input 
        type="file" 
        :id="uuid"
        class="vkf-upload-plus-input" 
        @change="handleFileChange"
        :accept="accept"
        
      />
      <el-button-group class="vkf-upload-plus-btng">

        <ElButton
          v-if="fileStatus === Status.uploading"
          type="danger"
          @click="handlePause"
        >
          暂停
        </ElButton>

        <ElButton 
          v-else-if="fileStatus === Status.done"
          type="success"
          disabled
        >
          已传
        </ElButton>
        
        <el-button 
          v-else
          type="primary"
          :disabled="!containerFile"
          @click="handleUpload"
        >上传</el-button>

      </el-button-group>
    </div>

  </VkfFormItem>
</template>

<style>
@keyframes hide {
  0% {
    opacity: 1; /* 初始状态为完全显示 */
  }
  100% {
    opacity: 0; /* 最终状态为完全隐藏 */
    display: none; /* 同时隐藏元素 */
  }
}

.vkf-upload-plus{
  --vkf-upload-plus-height: 34px;
}
.vkf-upload-plus-label{
 position: relative;
}
.vkf-upload-plus-cube-x,
.vkf-upload-plus-msg-x
{
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
}
.vkf-upload-plus-msg-x{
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
.vkf-upload-plus-msg{
  margin-left: 2px;
}
.vkf-upload-plus-cube {
  float: left;
  height: 100%;
}
.vkf-upload-plus-cube.error {
  background: var(--el-color-danger);
}
.vkf-upload-plus-cube .success{
  background: var(--el-color-success);
}
.vkf-upload-plus-cube .uploading{
  background: var(--el-color-primary);
}
.vkf-upload-plus-cube .error{
  background: var(--el-color-danger);
}

.vkf-upload-plus-btng >.el-button:first-child{
  border-radius: 0;
}
.vkf-upload-plus-btng >.el-button{
  height: var(--vkf-upload-plus-height);
}
.vkf-upload-plus-main{
  display: flex;
  align-items: center;
  border: var(--el-border);
  border-radius: var(--el-border-radius-base);
}
.vkf-upload-plus-label{
  cursor: pointer;
}
.vkf-upload-plus-label .el-input{
  pointer-events: none;
  --el-input-border-color: transparent;
}
.vkf-upload-plus-label .el-input.is-success .el-icon{
   color: var(--el-color-success);
}
.vkf-upload-plus-label .el-input.is-error .el-icon{
  color: var(--el-color-danger);
}
.vkf-upload-plus-input{
  display: none;
}
</style>