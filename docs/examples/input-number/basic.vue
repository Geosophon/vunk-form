<script lang="ts" setup>
import { VkfInputNumber } from '@vunk-form/components/input-number'
import { VkfForm } from '@vunk/form'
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
  

  <VkfForm dir="rtl">
    <VkfInputNumber 
      v-model="value"
      width="300px"
      :label="'input number'"
      :unit="'unit'"
      controls-position="right"
    ></VkfInputNumber>
  </VkfForm>
</template>