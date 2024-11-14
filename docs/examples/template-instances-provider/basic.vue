<script lang="ts" setup>
import { VkfTemplateInstancesProvider } from '@vunk-form/components/template-instances-provider'
import { VkfTemplatesDefault, __VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'

const source: __VkfTemplatesDefault.CoreSource[] = [
  {
    templateType: 'VkfInput',
    prop: 'name',
    label: '姓名',
  },
]

const source2: __VkfTemplatesDefault.CoreSource[] = [
  {
    templateType: 'VkfInput',
    prop: 'age',
    label: '年龄',
  },
]

</script>
<template>
  <VkfTemplateInstancesProvider>
    <VkfTemplatesDefault></VkfTemplatesDefault>

    <VkfFormItemRenderer
      :source="source"
    ></VkfFormItemRenderer>

    <VkfFormItemRenderer
      :source="source2"
    ></VkfFormItemRenderer>
  </VkfTemplateInstancesProvider>
</template>