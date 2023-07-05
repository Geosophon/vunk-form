<script lang="ts" setup>
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfTemplatesLayout } from '@vunk-form/components/templates-layout'
import { VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import { NormalObject, setData, getValue } from '@vunk/core'
import { ref } from 'vue'
import { Source } from './types'

const source: Source[] = [
  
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
          {
            templateType: 'TestTemplateK',
            value: 'test',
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

    <VkfTemplatesDefault
      :data="formData"
      @setData="setData(formData, $event)"
    ></VkfTemplatesDefault>

    <VkfTemplatesLayout :data="formData">
    </VkfTemplatesLayout>

    <VkfFormItemRendererTemplate :type="'TestTemplateK'">
      <template #default="{ k, raw }">
        <p>当前位置是：  {{  k  }}</p> 
        <p>当前value是： {{ raw.value  }} </p>
       
        <p>通过k获取当前source：</p>
        <p>{{ getValue(source, k)  }}</p>
      </template>
    </VkfFormItemRendererTemplate>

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
