<script lang="ts" setup>
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import CoreIndex from './index.vue'

</script>
<template>
  <VkfFormItemRendererTemplate type="VkfInputFile">
    <template #default="{ props, value, input }">
      <CoreIndex
        :model-value="value"
        v-bind="props"
        @update:model-value="input"
      >
      </CoreIndex>
    </template>
  </VkfFormItemRendererTemplate>
</template>
