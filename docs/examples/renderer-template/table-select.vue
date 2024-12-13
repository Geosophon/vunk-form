<script lang="ts" setup>
import { ref } from 'vue'
import { VkfSelect } from '@vunk-form/components/select'
import { ElDialog, ElOption, ElSelect } from 'element-plus'
import { Media } from '@vunk/core'

defineProps({
  modelValue: {
    type: String,
    default: undefined,
  },
})
defineEmits(['update:modelValue'])

const visible = ref(false)
const options = ref<Media[]>([])
getInfo()
function getInfo () {
  options.value = [
    {
      value: '1',
      label: 'Option1',
    },
    
  ]
}
</script>
<template>
  <VkfSelect
    :model-value="modelValue"
    :readonly="true"
    :options="options"
    @click="visible = true"
  >
  </VkfSelect>

  <ElDialog
    v-model="visible"
    :title="'Select'"
  >
    <ElSelect
      :model-value="{
        id: modelValue,
      }"
      :value-key="'id'"
      @update:model-value="$emit('update:modelValue', $event.id)"
    >
      <ElOption
        :label="'Option1'"
        :value="{
          id: '1',
          name: 'Option1',
        }"
      ></ElOption>

      <ElOption
        :label="'Option2'"
        :value="{
          id: '2',
          name: '2',
        }"
      ></ElOption>
    </ElSelect>
  </ElDialog>
</template>
