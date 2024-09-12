<script lang="ts" setup>
import { VkfVditor } from '@vunk-form/components/vditor'
import 'vditor/dist/index.css'
import { ref } from 'vue'
const value = ref('111')
</script>
<template>
  {{ value }}
  <VkfVditor
    v-model="value"
  ></VkfVditor>
</template>