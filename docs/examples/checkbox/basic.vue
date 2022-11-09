<script lang="ts" setup>
import { VkfCheckbox } from '@vunk-form/components/checkbox'
import { VueComponentPropsType } from '@vunk/core'
import { ref } from 'vue'
const data = ref()
const options: VueComponentPropsType<typeof VkfCheckbox>['options'] = [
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
  <VkfCheckbox
    :type="'button'"
    v-model="data"
    :options="options"
  >

  </VkfCheckbox>
</template>