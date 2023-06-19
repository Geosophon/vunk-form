<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfGeoinput } from '@vunk-form/components/geoinput'
import { VkfGeoinputRead } from '@vunk-form/components/geoinput-read'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'

export default defineComponent({
  name: 'VkfTemplatesMapbox',
  components: {
    VkfGeoinput,
    VkfGeoinputRead,
    VkfFormItemRendererTemplate,
  },
  emits,
  props,
  setup (props, { emit }) {
    return {}
  },
})
</script>
<template>
  <VkfFormItemRendererTemplate>
    <template #default="{data: props, templateIf }">


    </template>
  </VkfFormItemRendererTemplate>
</template>
