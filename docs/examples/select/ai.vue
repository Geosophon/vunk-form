<script lang="ts" setup>
import { ref } from 'vue'
import { createDeepSeek } from '@ai-sdk/deepseek'
import { setData } from '@vunk/core'
import { VkfAiProvider } from '@vunk-form/components/ai-provider'
import { VkfForm, __VkfForm } from '@vunk-form/components/form'

const apiKey = import.meta.env.VITE_DEEPSEEK_API_KEY as string | undefined

const deepseek = createDeepSeek({ apiKey })
const model = deepseek('deepseek-v4-flash')

const data = ref<Record<string, any>>({})

const formItems: __VkfForm.FormItem[] = [
  {
    prop: 'industries',
    label: '所属行业',
    templateType: 'VkfSelect',
    multiple: true,

    props: {
      options: 'children',
    },
    options: [
      {
        label: '软件和信息技术服务业',
        value: 'software',
        children: [
          { label: '软件开发', value: 'software-dev' },
          { label: '信息技术服务', value: 'it-service' },
        ],
      },
      {
        label: '科技推广和应用服务业',
        value: 'technology',
        children: [
          { label: '技术推广', value: 'tech-promotion' },
          { label: '科技中介', value: 'tech-intermediary' },
        ],
      },
      {
        label: '零售业',
        value: 'retail',
      },
    ],
    ai: {
      enable: true,
      prompt: '选择两个',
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