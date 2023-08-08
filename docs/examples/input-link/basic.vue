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
      :prop="'fileUrl'"
      v-model="data.fileUrl"
    >
    </VkfInputLink>
  </ElForm>

</template>