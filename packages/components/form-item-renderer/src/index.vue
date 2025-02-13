<script lang="ts" setup>
import { VkfTemplateInstancesProvider } from '@vunk-form/components/template-instances-provider'
import Core from './core.vue'
import { props as dProps } from './ctx'

const props = defineProps(dProps)


</script>
<template>
  <VkfTemplateInstancesProvider>
    <Core
      v-bind="{
        ...props,
        ...$attrs,
      }"
    >
      <slot></slot>
    </Core>
    <template #placeholder>
      <slot name="placeholder"></slot>
    </template>
  </VkfTemplateInstancesProvider>
</template>
