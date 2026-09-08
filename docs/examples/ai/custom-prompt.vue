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
  {
    prop: 'industry',
    label: '所属行业',
    templateType: 'VkfSelect',
    options: [
      { label: '软件和信息技术服务业', value: 'software' },
      { label: '科技推广和应用服务业', value: 'technology' },
      { label: '零售业', value: 'retail' },
    ],
    ai: { enable: true },
  },
  {
    prop: 'employeeCount',
    label: '员工人数',
    templateType: 'VkfInputNumber',
    ai: {
      prompt: '生成一个 50 到 500 之间的整数，只输出数字本身。',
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
  </VkfAiProvider>
</template>