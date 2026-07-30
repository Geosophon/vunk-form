<script lang="ts" setup>
import { VkfMonacoEditor } from '@vunk-form/components/monaco-editor'
import { VkfForm } from '@vunk/form'
import '@vunk/plus/index.css'
import { ref } from 'vue'

const value = ref(`function hello() {
  console.log("Hello, world!");
}`)
</script>
<template>
  <VkfForm>
    <VkfMonacoEditor
      v-model="value"
      :label="'代码段'"
    ></VkfMonacoEditor>
  </VkfForm>
</template>