<script lang="ts" setup>
import { VkfSlider } from '@vunk-form/components/slider'
import { ref } from 'vue'
const value = ref(0)
</script>
<template>
  <p>
    value | {{  value  }}
  </p>

  <VkfSlider
    v-model="value"
    :label="'Slider'"
    :default-model-value="1"
    :min="0"
    :max="1"
    :step="0.01"
  >
  </VkfSlider>
</template>