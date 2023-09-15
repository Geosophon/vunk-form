<script lang="ts" setup>
import { VkfInputLink } from '@vunk-form/components/input-link'
import { reactive } from 'vue'
const data = reactive({
  // fileUrl: 'https://pan.baidu.com/disk/main#/index?category=all',
  fileUrl: null,
})
</script>
<template>
  <ElForm :model="data">
    <VkfInputLink
      :prop="'fileUrl'"
      :label="'下载地址'"
      :readonly="true"
      v-model="data.fileUrl"
    >
    </VkfInputLink>
  </ElForm>

</template>