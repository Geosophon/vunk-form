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
    :label-position="'right'"
  >
    <VkfFormItem
      :prop="'username'"
      :label="'名称'"
      :label-position="'top'"
    >
      <ElInput v-model="data.username" />
    </VkfFormItem>

    <VkfFormItem
      :prop="'username'"
      :label="'名称2'"
      :label-position="'right'"
    >
      <ElInput v-model="data.username" />
    </VkfFormItem>
  </ElForm>
</template>
