<script lang="ts" setup>
import { VkfColorPicker } from '@vunk-form/components/color-picker'
import { ref } from 'vue'
const data = ref()
</script>
<template>
  <p>value: {{ typeof data }} | {{ data }}</p>
  
  <VkfColorPicker
    v-model="data"
  >
  </VkfColorPicker>
</template>