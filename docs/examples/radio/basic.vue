<script lang="ts" setup>
import { VkfRadio } from '@vunk-form/components/radio'
import { VueComponentPropsType } from '@vunk/core'
import { ref } from 'vue'

const data = ref('')
const options: VueComponentPropsType<typeof VkfRadio>['options'] = [
  {
    value: '1',
    border: true,
  },
  {
    value: '2',
    border: true,
  },
]
</script>
<template>
  <p>value: {{ typeof data }} | {{ data }}</p>
  <VkfRadio
    :type="'button'"
    v-model="data"
    :options="options"
  ></VkfRadio>
</template>