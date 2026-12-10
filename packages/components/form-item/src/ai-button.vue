<script lang="ts" setup>
import { ElButton, ElMessageBox } from 'element-plus'
import { computed } from 'vue'
import { VkfGenerateIcon } from '@vunk-form/components/generate-icon'
import { useLocale } from '@vunk-form/composables/element-plus'
import { useFormItemLabelContext } from './label-context'

defineOptions({ name: 'VkfFormItemAiButton' })

const ctx = useFormItemLabelContext()
const { tr } = useLocale()

const hasAi = computed(() => ctx?.hasAi ?? false)
const generating = computed(() => ctx?.generating ?? false)

/**
 * 生成中再点一次不再静默：确认后中止本次生成，已生成的文本保留
 */
function confirmCancel () {
  if (!ctx) return

  ElMessageBox.confirm(
    tr('vkf.formItem.aiCancelConfirm', 'AI 正在生成，是否取消本次生成？'),
    tr('el.messagebox.title', '提示'),
    {
      confirmButtonText: tr('vkf.formItem.aiCancel', '取消生成'),
      cancelButtonText: tr('vkf.formItem.aiContinue', '继续等待'),
      type: 'warning',
    },
  ).then(() => {
    ctx.cancelGenerate()
  }).catch(() => {
    // 选择继续等待
  })
}

function handleClick (e: MouseEvent) {
  if (generating.value) {
    confirmCancel()
    return
  }
  ctx?.handleGenerate(e)
}

/**
 * 不弹确认框的中止入口，供自定义按钮内容直接使用
 */
function cancel () {
  ctx?.cancelGenerate()
}
</script>

<template>
  <ElButton
    v-if="hasAi"
    text
    class="vkf-form-item-label-tip-button"
    type="primary"
    @click="handleClick"
  >
    <slot :generating="generating" :cancel="cancel">
      <VkfGenerateIcon :generating="generating" />
    </slot>
  </ElButton>
</template>
