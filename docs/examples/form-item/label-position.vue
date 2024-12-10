<script lang="ts" setup>
import { ref } from 'vue'
import { VkfFormItem } from '@vunk-form/components/form-item'
import { ElForm, ElConfigProvider } from 'element-plus'
import { NormalObject } from '@vunk/core'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
const data = ref({} as NormalObject)
</script>
<template>
  <ElConfigProvider :locale="zhCn">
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
  </ElConfigProvider>
</template>
