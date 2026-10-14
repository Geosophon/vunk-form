<script lang="ts" setup>
import type { AiDialogContext } from '@vunk-form/components/ai-provider'
import { ElButton, ElDialog, ElForm, ElFormItem, ElInput, ElOption, ElSelect, ElSwitch } from 'element-plus'
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  ctx: AiDialogContext | null
  visible: boolean
  modelId: string
  modelOptions: { label: string, value: string }[]
}>()

const emit = defineEmits<{
  close: []
  'update:modelId': [string]
}>()

const prompt = ref('')
const stream = ref(false)
const generating = ref(false)

const label = computed(() => {
  return props.ctx?.formItem?.label ?? props.ctx?.formItem?.prop
})

watch(() => props.ctx, (ctx) => {
  if (!ctx) return
  prompt.value = ctx.ai.prompt ?? ''
  stream.value = !!ctx.ai.stream
})

async function handleGenerate () {
  if (!props.ctx) return

  generating.value = true
  try {
    await props.ctx.generate(
      {
        prompt: prompt.value,
        stream: stream.value,
      },
      {
        // 流式时首个分块到达即关闭，避免弹窗遮挡输入框
        onFirstChunk: () => emit('close'),
      },
    )
    emit('close')
  } finally {
    generating.value = false
  }
}
</script>

<template>
  <ElDialog
    :model-value="visible"
    title="AI 生成"
    width="480px"
    @close="emit('close')"
  >
    <ElForm
      v-if="ctx"
      label-position="top"
    >
      <ElFormItem label="字段">
        <span>{{ label }}</span>
      </ElFormItem>

      <ElFormItem label="模型">
        <ElSelect
          :model-value="modelId"
          @update:model-value="emit('update:modelId', $event)"
        >
          <ElOption
            v-for="item in modelOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </ElSelect>
      </ElFormItem>

      <ElFormItem label="提示词">
        <ElInput
          v-model="prompt"
          type="textarea"
          :rows="4"
        />
      </ElFormItem>

      <ElFormItem label="流式生成">
        <ElSwitch v-model="stream" />
      </ElFormItem>
    </ElForm>

    <template #footer>
      <ElButton @click="emit('close')">
        取消
      </ElButton>

      <ElButton
        type="primary"
        :loading="generating"
        @click="handleGenerate"
      >
        生成
      </ElButton>
    </template>
  </ElDialog>
</template>
