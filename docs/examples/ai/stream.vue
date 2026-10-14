<script lang="ts" setup>
import { ref } from 'vue'
import { createDeepSeek } from '@ai-sdk/deepseek'
import { setData } from '@vunk/core'
import { VkfAiProvider } from '@vunk-form/components/ai-provider'
import { VkfForm, __VkfForm } from '@vunk-form/components/form'

const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY as string | undefined

const deepseek = createDeepSeek({ apiKey })
const model = deepseek('deepseek-v4-flash')

const data = ref({})

const formItems: __VkfForm.FormItem[] = [
  {
    prop: 'companyIntroduction',
    label: '企业简介',
    templateType: 'VkfInput',
    type: 'textarea',
    ai: {
      stream: true,
      prompt: '生成一段 200 字左右的企业简介。',
    },
    required: true,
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
  </VkfAiProvider>
</template>