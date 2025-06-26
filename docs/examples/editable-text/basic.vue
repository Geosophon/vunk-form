<script lang="ts" setup>
import { VkfEditableText } from '@vunk-form/components/editable-text'
import { ref } from 'vue'
const value = ref('Editable Text Example')
</script>
<template>
  <VkfEditableText
    v-model="value"
    :prop="'abc'"
  ></VkfEditableText>
</template>