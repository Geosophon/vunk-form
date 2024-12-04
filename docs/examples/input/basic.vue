<script lang="ts" setup>
import { VkfInput } from '@vunk-form/components/input'
import { ref } from 'vue'
const data = ref('')
</script>
<template>
  <p>value: {{ typeof data }} | {{ data }}  </p>
  <VkfInput
    v-model="data"
    :label="'test'"
  >
    <template #formItem>
      <p>xxx</p>
    </template>
  </VkfInput>
</template>