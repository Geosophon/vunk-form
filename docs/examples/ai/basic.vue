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
    prop: 'companyName',
    label: '企业名称',
    templateType: 'VkfInput',
    ai: { enable: true },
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