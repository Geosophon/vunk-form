<script lang="ts" setup>
import { VkfTemplatesLayout, VkfFormItemRendererTemplate } from '@vunk/form'
import { VkfTemplateInstancesProvider } from '@vunk-form/components/template-instances-provider'
import { VkfInputCollection } from '@vunk-form/components/input-collection'
import { defineAsyncComponent } from 'vue'
import { VkfInputFileTemplate } from '@vunk-form/components/input-file'
const VkfTemplatesDefault = defineAsyncComponent(() => import('@vunk-form/components/templates-default'))

</script>
<template>
  <VkfTemplateInstancesProvider>
    <VkfTemplatesDefault></VkfTemplatesDefault>
    <VkfTemplatesLayout></VkfTemplatesLayout>
    <VkfInputFileTemplate></VkfInputFileTemplate>
    <VkfFormItemRendererTemplate
      type="VkfInputCollection"
    >
      <template #default="{ props, value, input }">
        <VkfInputCollection
          :model-value="value"
          v-bind="props"
          @update:model-value="input"
        ></VkfInputCollection>
      </template>
    </VkfFormItemRendererTemplate>

    <slot></slot>
  </VkfTemplateInstancesProvider>
</template>
