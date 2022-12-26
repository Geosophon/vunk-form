<script lang="ts" setup>
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfFormItemRendererTemplateLayout } from '@vunk-form/components/form-item-renderer-template-layout'
import type { ElRowSource, ElColSource, VkfFlexSource, FormItemRendererSource } from '@vunk/form'
import { VkfFormItemRendererTemplateDefault } from '@vunk-form/components/form-item-renderer-template-default'
import { NormalObject, setData } from '@vunk/core'
import { ref } from 'vue'
type RendererSource = FormItemRendererSource | ElRowSource<RendererSource> 
| ElColSource<RendererSource> 
| VkfFlexSource<RendererSource>

const source: RendererSource[] = [
  {
    templateType: 'VkfInput',
    label: 'ttt',
    prop: 'ttt',
  },
  {
    templateType: 'ElRow',
    templateSlots: [
      
      {
        templateType: 'ElCol',
        span: 14,
        templateSlots: [
          {
            templateType: 'VkfInput',
            label: '姓名',
            prop: 'name',

          },
        ],
      },

      {
        templateType: 'ElCol',
        span: 10,
        templateSlots: [
          {
            templateType: 'VkfInput',
            label: '年龄',
            prop: 'age',
          },
        ],
      },

    ],
  },
]

const formData = ref<NormalObject>({})
</script>
<template>
  <VkfFormItemRenderer :source="source">
    <VkfFormItemRendererTemplateDefault
      :data="formData"
      @setData="setData(formData, $event)"
    ></VkfFormItemRendererTemplateDefault>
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