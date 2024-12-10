<script lang="ts" setup>
import { ref } from 'vue'
import { VkfFormItem } from '@vunk-form/components/form-item'
import { ElForm } from 'element-plus'
import { NormalObject } from '@vunk/core'
const data = ref({} as NormalObject)
</script>
<template>
  <ElForm
    :model="data"
  >
    <VkfFormItem
      :prop="'username'"
      :label="'名称'"
      :form-item-size="'large'"
    >
      <ElInput v-model="data.username" />
    </VkfFormItem>
  </ElForm>
</template>
