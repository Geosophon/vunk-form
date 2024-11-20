<script lang="ts" setup>
import { VkfMonacoEditor } from '@vunk-form/components/monaco-editor'
import { VkfForm } from '@vunk/form'
import '@vunk/plus/index.css'
</script>
<template>
  <VkfForm>
    <VkfMonacoEditor
      :label="'代码段'"
    ></VkfMonacoEditor>
  </VkfForm>
</template>