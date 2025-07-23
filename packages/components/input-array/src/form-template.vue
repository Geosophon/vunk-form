<script lang="ts" setup>

import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import Core from './index.vue'


</script>
<template>
  <VkfFormItemRendererTemplate type="VkfInputArray">
    <template #default="{ input, value, props }">
      <Core
        v-bind="props"
        :model-value="value"
        @update:model-value="input"
      ></Core>
    </template>
  </VkfFormItemRendererTemplate>
</template>
