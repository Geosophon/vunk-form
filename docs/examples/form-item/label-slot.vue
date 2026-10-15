<script lang="ts" setup>
import { ref } from 'vue'
import { createDeepSeek } from '@ai-sdk/deepseek'
import { NormalObject, setData } from '@vunk/core'
import { VkfAiProvider } from '@vunk-form/components/ai-provider'
import { VkfForm } from '@vunk-form/components/form'
import { VkfFormItem, VkfFormItemAiButton } from '@vunk-form/components/form-item'

const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY as string | undefined

const deepseek = createDeepSeek({ apiKey })
const model = deepseek('deepseek-v4-flash')

const data = ref({} as NormalObject)
</script>

<template>
  <VkfAiProvider :model="model">
    <VkfForm :model="data" label-position="top" @set-data="setData(data, $event)">
      <VkfFormItem :prop="'summary'" :label="'摘要'" :ai="{ stream: true }" :full-label="true">
        <template #label>
          <div sk-flex="row-between-center">
            <span class="demo-label-slot-title">摘要（自定义标题样式）</span>

            <VkfFormItemAiButton>
              <template #default="{ generating }">
                <span v-if="generating">生成中...</span>
                <span v-else>生成</span>
              </template>
            </VkfFormItemAiButton>
          </div>
        </template>





        <el-input v-model="data.summary" type="textarea" :rows="3" />
      </VkfFormItem>
    </VkfForm>
  </VkfAiProvider>
</template>

<style>
.demo-label-slot-title {
  font-weight: 700;
  vertical-align: middle;
}
</style>
