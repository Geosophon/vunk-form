<script lang="ts" setup>
import { VkfInputLink } from '@vunk-form/components/input-link'
import { reactive, ref } from 'vue'
const data = reactive({
  fileUrl: '',
})
</script>
<template>
  <ElForm :model="data">
    <VkfInputLink
      :reference-label="'重要文件'"
      :reference-only="true"
      :reference-url="'https://www.baidu.com'"
    >
    </VkfInputLink>
  </ElForm>

</template>
