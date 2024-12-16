<script lang="ts" setup>
import { VkfTemplatesDefault, VkfTemplatesLayout, VkfFormItemRendererTemplate } from '@vunk/form'
import { VkfTemplateInstancesProvider } from '@vunk-form/components/template-instances-provider'
import { VkfInputCollection } from '@vunk-form/components/input-collection'

</script>
<template>
  <VkfTemplateInstancesProvider>
    <VkfTemplatesDefault></VkfTemplatesDefault>
    <VkfTemplatesLayout></VkfTemplatesLayout>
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
