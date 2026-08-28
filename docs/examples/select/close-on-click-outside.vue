<script lang="ts" setup>
import { VkfSelect } from '@vunk-form/components/select'
import { ref } from 'vue'
const value = ref('')
const closeOnClickOutside = ref(false)

const options = [
  {
    label: '选项1',
    value: '1',
  },
  {
    label: '选项2',
    value: '2',
  },
  {
    label: '选项3',
    value: '3',
  },
]
</script>
<template>
  <ElButton @click="closeOnClickOutside = !closeOnClickOutside">
    closeOnClickOutside: {{ closeOnClickOutside }}
  </ElButton>
  <p> value: {{ value }}</p> 

  <div w-500px>
    <VkfSelect 
      v-model="value"
      :options="options"
      :close-on-click-outside="closeOnClickOutside"
      placeholder="点击外部不会关闭下拉菜单"
    >
    </VkfSelect>
  </div>
</template>