<script lang="ts" setup>
import { computed, ref } from 'vue'
import { createDeepSeek } from '@ai-sdk/deepseek'
import { setData } from '@vunk/core'
import { VkfAiProvider } from '@vunk-form/components/ai-provider'
import { VkfForm, __VkfForm } from '@vunk-form/components/form'
import DialogPanel from './dialog-panel.vue'

const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY as string | undefined

const deepseek = createDeepSeek({ apiKey })

const modelOptions = [
  { label: 'deepseek-v4-flash', value: 'deepseek-v4-flash' },
  { label: 'deepseek-v4-pro', value: 'deepseek-v4-pro' },
]

const modelId = ref(modelOptions[0].value)

const model = computed(() => deepseek(modelId.value))

const data = ref({})

const formItems: __VkfForm.FormItem[] = [
  {
    prop: 'companyName',
    label: '企业名称',
    templateType: 'VkfInput',
    required: true,
    formItemTip: '将作为生成简介的依据',
    ai: { enable: true },
  },
  {
    prop: 'companyIntro',
    label: '企业简介',
    templateType: 'VkfInput',
    ai: {
      stream: true,
      prompt: '为该企业撰写一段 100 字以内的简介，只输出正文。',
    },
  },
]
</script>

<template>
  <p>{{ data }}</p>

  <VkfAiProvider :model="model">
    <VkfForm
      :data="data"
      :form-items="formItems"
      @set-data="setData(data, $event)"
    />

    <template #dialog="{ ctx, visible, close }">
      <DialogPanel
        :ctx="ctx"
        :visible="visible"
        :model-id="modelId"
        :model-options="modelOptions"
        @close="close"
        @update:model-id="modelId = $event"
      />
    </template>
  </VkfAiProvider>
</template>
