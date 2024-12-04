<script lang="ts" setup>
import { VkfInputNumber } from '@vunk-form/components/input-number'
import { ref } from 'vue'
const value = ref(1)
</script>
<template>
  <p> value: {{ typeof value }} | {{ value }} </p>
  <VkfInputNumber 
    v-model="value"
    :label="'input number'"
    :unit="'unit'"
  ></VkfInputNumber>
</template>