<script lang="ts" setup>
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfFormItemRendererTemplateLayout } from '@vunk-form/components/form-item-renderer-template-layout'
import type { ElRowSource, ElColSource, VkfFlexSource } from '@vunk/form'
type RendererSource = ElRowSource<RendererSource> 
| ElColSource<RendererSource> 
| VkfFlexSource<RendererSource>

const source: RendererSource[] = [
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
    <VkfFormItemRendererTemplateLayout></VkfFormItemRendererTemplateLayout>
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