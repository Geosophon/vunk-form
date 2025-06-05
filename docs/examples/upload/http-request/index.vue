<script lang="ts" setup>
import { ref } from 'vue'
import { SkUpload } from './upload'
// id 拼接的字符串
const fileIds = ref('')
</script>
<template>
  <SkUpload
    v-model="fileIds"
    :label="'自定义接口上传文件'"
  ></SkUpload>
</template>
