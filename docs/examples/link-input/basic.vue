<script lang="ts" setup>
import { VkfLinkInput } from '@vunk-form/components/link-input'
import { reactive, ref } from 'vue'
const data = reactive({
  fileUrl: '',
})
</script>
<template>
  <ElForm :model="data">
    <VkfLinkInput
      :prop="'fileUrl'"
      :label="'文件链接'"
      v-model="data.fileUrl"
    >
    </VkfLinkInput>
  </ElForm>

</template>