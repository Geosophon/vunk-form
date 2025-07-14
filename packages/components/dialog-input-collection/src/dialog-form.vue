<script lang="ts" setup>
import { ref, watch } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { ElDialog } from 'element-plus'
import { setData } from '@vunk/core'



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
  formItems: {
    type: Array,
    default: () => [],
  },
  dialogFormProps: {
    type: Object,
    default: () => ({}),
  },
})
const emit = defineEmits(['update:modelValue', 'update:visible', 'change'])

const formData = ref(props.modelValue)

watch(() => props.visible, (v) => {
  if (props.openReset && v) {
    formData.value = { ...props.modelValue }
  }
})

function handleSubmit () {
  emit('update:modelValue', formData.value)
  emit('change', formData.value)
  emit('update:visible', false)
}

</script>
<template>
  <ElDialog 
    :model-value="visible"
    @update:model-value="$emit('update:visible', $event)"
  >
    <template #header>
      <slot name="header"></slot>
    </template>

    <VkfForm
      v-bind="dialogFormProps"
      :form-items="formItems"
      :data="formData"
      @set-data="setData(formData, $event)"
    >
    </VkfForm>

    <template #footer>
      <ElButton @click="$emit('update:visible', false)">
        取消
      </ElButton>
      <ElButton type="primary" @click="handleSubmit">
        确定
      </ElButton>
    </template>
  </ElDialog>
</template>
