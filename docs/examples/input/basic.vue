<script lang="ts" setup>
import { VkfInput } from '@vunk-form/components/input'
import { ref } from 'vue'
const data = ref('')
</script>
<template>
  <VkfInput
    :label="'test'"
    v-model="data"
  ></VkfInput>
</template>