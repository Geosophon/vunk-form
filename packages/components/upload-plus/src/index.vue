<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, reactive, ref } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { FileContainer, Chunk } from './types'
import { ElInput, ElButtonGroup, ElButton, ElMessage } from 'element-plus'
import { Status } from './const'
import { createFileChunk, calculateFileHashSample } from '@vunk-form/shared/upload'
import { verify, upload } from './api'



export default defineComponent({
  name: 'VkfUploadPlus',
  components: {
    VkfFormItem,
    ElInput, ElButtonGroup, ElButton,
  },
  emits,
  props,
  setup (props, { emit }) {

    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const uuid = Math.random().toString(36).slice(-8)

    const container = reactive<FileContainer>({})
    const chunks = ref<Chunk[]>([])
  
    const handleFileChange = (e: Event) => {
      const target = e.target as HTMLInputElement
      const file = target.files?.[0]
      if (file) {
        container.file = file
      }
    }
    const status = ref<Status>(Status.wait)

    const handleUpload = async () => {
      if (!container.file) return
      status.value = Status.uploading
      const chunkFiles = createFileChunk(container.file, props.size)
      const hash = await calculateFileHashSample(container.file)
      container.hash = hash

      // 判断文件是否在服务器上存在, 
      // const { uploaded, uploadedList } = await verify({
      //   filename: container.file.name,
      //   hash,
      // })
      const uploaded = false
      const uploadedList:string[] = []

      if (uploaded) {
        ElMessage({
          type: 'success',
          message: '上传成功',
        })
        return 
      }
      const sliceSize = chunkFiles[0].size
      chunks.value = chunkFiles.map((chunk, index) => {
        const _container = container as Required<FileContainer>
        const chunkHash = _container.hash + '-' + index
        return {
          fileName: _container.file.name,
          fileHash: _container.hash,
          fileSize: _container.file.size,

          chunk: chunk,
          hash: chunkHash,
          index,
          progress: uploadedList.indexOf(chunkHash) > -1 ? 100 : 0,
          
          // 其他
          chunksLength: chunkFiles.length,
          sliceSize: sliceSize,

        }
      })

      uploadChunks(uploadedList)


    }

    function uploadChunks (uploadedList: string[] = []) {
      chunks.value
        .filter(chunk => uploadedList.indexOf(chunk.hash) === -1)
        .map(item => {
          return upload(item)
        })
    }

    return {
      formItemBindProps,
      handleFileChange,
      uuid,
      container,
      handleUpload,
      status,
    }
  },
})
</script>
<template>
  <VkfFormItem
     v-bind="formItemBindProps"
  >
    <div class="vkf-upload-plus-main">
      <label :for="uuid" class="vkf-upload-plus-label">
        <ElInput 
          class="vkf-upload-plus"
          :modelValue="container.file?.name"
        >
        </ElInput>
      </label>
      <input 
        type="file" 
        :id="uuid"
        class="vkf-upload-plus-input" 
        @change="handleFileChange"
      />
      <el-button-group class="vkf-upload-plus-btng">
        <el-button 
          type="primary"
          @click="handleUpload"
        >上传</el-button>
      </el-button-group>
    </div>

  </VkfFormItem>
</template>
<style>
.vkf-upload-plus-btng >.el-button:first-child{
  border-radius: 0;
}
.vkf-upload-plus-btng >.el-button{
  height: 34px;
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
.vkf-upload-plus-input{
  display: none;
}
</style>