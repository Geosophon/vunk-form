<script lang="ts" setup>
import { VkfInputFile } from '@vunk-form/components/input-file'
import { ElButton } from 'element-plus'
import { ref } from 'vue'

// 单文件示例
const singleFile = ref<File>()

// 多文件示例
const multipleFiles = ref<File[]>([])

function handlelog () {
  console.log('单文件:', singleFile.value)
  console.log('多文件:', multipleFiles.value)
}

</script>

<template>
  <ElButton
    @click="handlelog"
  >
    log
  </ElButton>
  <div class="demo-container">
    <h3>单文件选择</h3>
    <VkfInputFile
      v-model="singleFile"
      tip="选择一个文件"
    />
    <p v-if="singleFile">
      已选择: {{ singleFile.name }} ({{ (singleFile.size / 1024).toFixed(2) }} KB)
    </p>

    <h3>多文件选择</h3>
    <VkfInputFile
      v-model="multipleFiles"
      multiple
      tip="可以选择多个文件"
    />
    <p v-if="multipleFiles.length">
      已选择 {{ multipleFiles.length }} 个文件
    </p>
  </div>
</template>

