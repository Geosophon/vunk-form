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
      :required="true"
      :rules="[
        {
          pattern: /^[a-zA-Z0-9_-]{4,16}$/,
          message: '用户名必须是4-16位字母、数字、下划线、减号'
        }
      ]"
    >
      <ElInput v-model="data.username" />
    </VkfFormItem>
  </ElForm>
</template>
