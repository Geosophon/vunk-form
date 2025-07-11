<script lang="ts" setup>
import { ref, watch } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { ElDialog } from 'element-plus'


const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  modelValue: {
    type: Object,
    default: () => ({}),
  },
  openReset: {
    type: Boolean,
    default: true,
  },
  visible: {
    type: Boolean,
    default: false,
  },
})
defineEmits(['update:modelValue', 'update:visible'])

const formData = ref(props.modelValue)

watch(() => props.visible, (v) => {
  if (props.openReset && v) {
    formData.value = { ...props.modelValue }
  }
})

</script>
<template>
  <ElDialog 
    :model-value="visible"
    @update:model-value="$emit('update:visible', $event)"
  >
    <template #header>
      <slot name="header"></slot>
    </template>

    <VkfForm>
    </VkfForm>
  </ElDialog>
</template>
