<script lang="ts" setup>
import { ElButton } from 'element-plus'
import { computed } from 'vue'
import { VkfGenerateIcon } from '@vunk-form/components/generate-icon'
import { useFormItemLabelContext } from './label-context'

defineOptions({ name: 'VkfFormItemAiButton' })

const ctx = useFormItemLabelContext()

const hasAi = computed(() => ctx?.hasAi ?? false)
const generating = computed(() => ctx?.generating ?? false)

function handleClick (e: MouseEvent) {
  ctx?.handleGenerate(e)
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
    <slot :generating="generating">
      <VkfGenerateIcon :generating="generating" />
    </slot>
  </ElButton>
</template>
