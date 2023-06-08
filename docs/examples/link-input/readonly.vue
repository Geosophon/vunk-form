<script lang="ts" setup>
import { VkfLinkInput } from '@vunk-form/components/link-input'
import { reactive } from 'vue'
const data = reactive({
  fileUrl: 'https://pan.baidu.com/disk/main#/index?category=all',
})
</script>
<template>
  <ElForm :model="data">
    <VkfLinkInput
      :prop="'fileUrl'"
      :label="'文件链接'"
      :readonly="true"
      v-model="data.fileUrl"
    >
    </VkfLinkInput>
  </ElForm>

</template>