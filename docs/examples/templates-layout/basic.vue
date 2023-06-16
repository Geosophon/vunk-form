<script lang="ts" setup>
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfTemplatesLayout } from '@vunk-form/components/templates-layout'
import type { AllTemplatsSource } from '@vunk/form'

const source: AllTemplatsSource[] = [
  {
    templateType: 'ElRow',
    templateSlots: [
      
      {
        templateType: 'ElCol',
        span: 14,
        templateSlots: [
          {
            templateType: 'VkfFlex',
            class: 'layout-test-bg-1',
          },
        ],
      },

      {
        templateType: 'ElCol',
        span: 10,
        templateSlots: [
          {
            templateType: 'VkfFlex',
            class: 'layout-test-bg-2',
          },
        ],
      },

    ],
  },
]
</script>
<template>
  <VkfFormItemRenderer :source="source">
    <VkfTemplatesLayout></VkfTemplatesLayout>
  </VkfFormItemRenderer>
</template>
<style>
.layout-test-bg-1{
  height: 50px;
  background: darkcyan;
}
.layout-test-bg-2{
  height: 50px;
  background: darkgreen;
}
</style>