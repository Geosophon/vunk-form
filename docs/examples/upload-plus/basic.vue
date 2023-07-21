<script lang="ts" setup>
import { VkfUploadPlus } from '@vunk-form/components/upload-plus'
import { VkfInput } from '@vunk-form/components/input'
import { ref } from 'vue'
const url = ref('')
</script>
<template>
  <VkfInput 
    :label="'上传地址'"
    v-model="url"
  ></VkfInput>
  <VkfUploadPlus
    :url="url"
  ></VkfUploadPlus>
</template>