<script lang="ts" setup>
import { computed, h, ref } from 'vue'
import { ElButton } from 'element-plus'
import { VkfForm } from '@vunk-form/components/form'
import { VkfInput } from '@vunk-form/components/input'
import { useAi } from '@vunk-form/components/ai-provider'
import { VkfGenerateIcon } from '@vunk-form/components/generate-icon'

const data = ref<Record<string, any>>({
  companyName: '',
})

const ai = useAi()
const generating = ref(false)

const formItemSlots = computed(() => ({
  labelActions: () => h(
    ElButton,
    {
      text: true,
      class: 'vkf-form-item-label-tip-button',
      type: 'primary',
      onClick: handleGenerate,
    },
    () => h(VkfGenerateIcon, {
      generating: generating.value,
    }),
  ),
}))

async function handleGenerate () {
  if (!ai || generating.value) return

  generating.value = true
  try {
    const ctx = {
      prop: 'companyName',
      label: '企业名称',
      client: ai,
    }

    if (ai.generateStream) {
      // 流式生成：逐块填充
      let text = ''
      await ai.generateStream(ctx, {
        onChunk (chunk) {
          text += chunk
          data.value.companyName = text
        },
        onDone () {
          data.value.companyName = text
        },
      })
    } else {
      // 非流式回退
      const patch = await ai.generate(ctx)
      const value = patch.companyName
      if (value !== undefined) {
        data.value.companyName = value
      }
    }
  } finally {
    generating.value = false
  }
}
</script>

<template>
  <VkfForm :data="data">
    <VkfInput
      v-model="data.companyName"
      prop="companyName"
      label="企业名称"
      type="textarea"
      label-tip="test"
      :form-item-slots="formItemSlots"
    />
  </VkfForm>
</template>