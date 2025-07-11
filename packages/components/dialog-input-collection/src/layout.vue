<script lang="ts" setup>
import { VkfRendererData } from '@vunk-form/components/renderer-data'
import { VkfTemplateInstancesProvider } from '@vunk-form/components/template-instances-provider'
import { VkfInformationTemplates, VkfInformationData } from '@vunk-form/components/information-renderer'
import { VkfInformationTemplatesDefault } from '@vunk-form/components/information-templates-default'
import { VkfTemplatesDefault } from '@vunk-form/components/templates-default'

defineProps({
  data: {
    type: Object,
    default: () => ({}),
  },
})
defineEmits(['setData'])

</script>
<template>
  <VkfTemplateInstancesProvider>
    <template #placeholder>
      <VkfTemplatesDefault></VkfTemplatesDefault>
    </template>

    <VkfInformationTemplates>
      <template #placeholder>
        <VkfInformationTemplatesDefault></VkfInformationTemplatesDefault>
      </template>

      <VkfRendererData :data="data" @set-data="$emit('setData', $event)">
        <VkfInformationData 
          :data="data" 
          @set-data="$emit('setData', $event)"
        >
          <slot></slot>
        </VkfInformationData>
      </VkfRendererData>
    </VkfInformationTemplates>
  </VkfTemplateInstancesProvider>
</template>
